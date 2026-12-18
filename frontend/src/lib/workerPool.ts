/**
 * workerPool.ts
 *
 * Singleton Worker pool.
 *
 * Problem with the previous pattern:
 *   new Worker(...) → postMessage → terminate   (every single conversion)
 *   ↑ ~50–100 ms OS-thread startup cost each time, plus GC pressure.
 *
 * Solution:
 *   One persistent Worker per script key, kept alive across conversions.
 *   Each job is tagged with a unique jobId so progress + result messages
 *   from concurrent or sequential runs can be correctly demultiplexed.
 *
 * Usage:
 *   const pool = getWorkerPool("my-worker", () =>
 *     new Worker(new URL("./myWorker.ts", import.meta.url))
 *   );
 *   const result = await pool.run(payload, { signal, onProgress });
 *
 * Important:
 *   Keep `new Worker(new URL(...))` inside the factory so webpack can treat it
 *   as a Worker entrypoint. Passing only a URL object can emit raw `.ts` assets
 *   that browsers refuse to execute due MIME checks.
 *
 * The workers themselves must:
 *   1. Echo `jobId` on every message they post back.
 *   2. Accept `{ type: "run", jobId, payload }` requests.
 */

export type PoolJobOptions = {
  signal: AbortSignal;
  onProgress?: (percent: number) => void;
  /** Buffers to transfer (not copy) to the worker with the job payload. */
  transfer?: Transferable[];
};

type PendingJob<TResult> = {
  resolve: (value: TResult) => void;
  reject: (reason: unknown) => void;
  onProgress?: (percent: number) => void;
  signal: AbortSignal;
  onAbort: () => void;
  slot: Slot;
};

type IncomingMessage<TResult> =
  | { type: "progress"; jobId: number; percent: number }
  | { type: "done"; jobId: number; result: TResult }
  | { type: "error"; jobId: number; message: string };

type WorkerFactory = () => Worker;

type Slot = { worker: Worker | null; load: number };

/**
 * How many parallel workers a CPU-heavy pool should use on this device.
 * Phones with little memory get a single worker so big images do not exhaust RAM.
 */
export function suggestedWorkerCount(max = 3): number {
  if (typeof navigator === "undefined") return 1;

  const cores = navigator.hardwareConcurrency || 2;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (typeof memory === "number" && memory <= 2) return 1;

  return Math.max(1, Math.min(max, Math.floor(cores / 2)));
}

class WorkerPool<TPayload, TResult> {
  private slots: Slot[];
  private nextJobId = 1;
  private pending = new Map<number, PendingJob<TResult>>();
  private readonly createWorker: WorkerFactory;

  constructor(createWorker: WorkerFactory, size: number) {
    this.createWorker = createWorker;
    this.slots = Array.from({ length: Math.max(1, size) }, () => ({ worker: null, load: 0 }));
  }

  get size(): number {
    return this.slots.length;
  }

  private pickSlot(): Slot {
    return this.slots.reduce((best, slot) => (slot.load < best.load ? slot : best));
  }

  private getWorker(slot: Slot): Worker {
    if (!slot.worker) {
      const worker = this.createWorker();
      slot.worker = worker;

      worker.onmessage = (event: MessageEvent<IncomingMessage<TResult>>) => {
        const msg = event.data;
        if (!msg || typeof msg !== "object" || !("jobId" in msg)) return;

        const job = this.pending.get(msg.jobId);
        if (!job) return;

        if (msg.type === "progress") {
          job.onProgress?.(msg.percent);
          return;
        }

        // Terminal message — remove from pending and clean up abort listener.
        this.pending.delete(msg.jobId);
        job.slot.load = Math.max(0, job.slot.load - 1);
        job.signal.removeEventListener("abort", job.onAbort);

        if (msg.type === "done") {
          job.resolve(msg.result);
        } else if (msg.type === "error") {
          job.reject(new Error(msg.message || "Worker error"));
        }
      };

      worker.onerror = (event: ErrorEvent) => {
        const location = event.filename
          ? ` at ${event.filename}:${event.lineno}:${event.colno}`
          : "";
        const err = new Error((event.message || "Worker crashed") + location);
        // Reject only the jobs that were running on this worker and restart it on next use.
        for (const [jobId, job] of this.pending) {
          if (job.slot !== slot) continue;
          job.signal.removeEventListener("abort", job.onAbort);
          job.reject(err);
          this.pending.delete(jobId);
        }
        slot.load = 0;
        slot.worker?.terminate();
        slot.worker = null;
      };
    }
    return slot.worker;
  }

  run(payload: TPayload, options: PoolJobOptions): Promise<TResult> {
    return new Promise<TResult>((resolve, reject) => {
      if (options.signal.aborted) {
        reject(new DOMException("Aborted", "AbortError"));
        return;
      }

      const jobId = this.nextJobId++;
      const slot = this.pickSlot();

      const onAbort = () => {
        if (this.pending.delete(jobId)) {
          slot.load = Math.max(0, slot.load - 1);
        }
        reject(new DOMException("Aborted", "AbortError"));
        // Worker stays alive — it will finish the current job but
        // we just discard whatever it sends for this jobId.
      };

      this.pending.set(jobId, {
        resolve,
        reject,
        onProgress: options.onProgress,
        signal: options.signal,
        onAbort,
        slot,
      });
      slot.load += 1;

      options.signal.addEventListener("abort", onAbort, { once: true });

      const worker = this.getWorker(slot);
      worker.postMessage({ type: "run", jobId, payload }, options.transfer ?? []);
    });
  }
}

/** Module-level singletons — one pool per worker script key. */
const _pools = new Map<string, WorkerPool<unknown, unknown>>();

export function getWorkerPool<TPayload, TResult>(
  poolId: string,
  createWorker: WorkerFactory,
  size = 1
): WorkerPool<TPayload, TResult> {
  if (!_pools.has(poolId)) {
    _pools.set(
      poolId,
      new WorkerPool<TPayload, TResult>(createWorker, size) as unknown as WorkerPool<unknown, unknown>
    );
  }
  return _pools.get(poolId) as unknown as WorkerPool<TPayload, TResult>;
}
