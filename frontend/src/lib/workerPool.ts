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
};

type PendingJob<TResult> = {
  resolve: (value: TResult) => void;
  reject: (reason: unknown) => void;
  onProgress?: (percent: number) => void;
  signal: AbortSignal;
  onAbort: () => void;
};

type IncomingMessage<TResult> =
  | { type: "progress"; jobId: number; percent: number }
  | { type: "done"; jobId: number; result: TResult }
  | { type: "error"; jobId: number; message: string };

type WorkerFactory = () => Worker;

class WorkerPool<TPayload, TResult> {
  private worker: Worker | null = null;
  private nextJobId = 1;
  private pending = new Map<number, PendingJob<TResult>>();
  private readonly createWorker: WorkerFactory;

  constructor(createWorker: WorkerFactory) {
    this.createWorker = createWorker;
  }

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = this.createWorker();

      this.worker.onmessage = (event: MessageEvent<IncomingMessage<TResult>>) => {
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
        job.signal.removeEventListener("abort", job.onAbort);

        if (msg.type === "done") {
          job.resolve(msg.result);
        } else if (msg.type === "error") {
          job.reject(new Error(msg.message || "Worker error"));
        }
      };

      this.worker.onerror = (event: ErrorEvent) => {
        const location = event.filename
          ? ` at ${event.filename}:${event.lineno}:${event.colno}`
          : "";
        const err = new Error((event.message || "Worker crashed") + location);
        // Reject every pending job and restart the worker on next use.
        for (const job of this.pending.values()) {
          job.signal.removeEventListener("abort", job.onAbort);
          job.reject(err);
        }
        this.pending.clear();
        this.worker?.terminate();
        this.worker = null;
      };
    }
    return this.worker;
  }

  run(payload: TPayload, options: PoolJobOptions): Promise<TResult> {
    return new Promise<TResult>((resolve, reject) => {
      if (options.signal.aborted) {
        reject(new DOMException("Aborted", "AbortError"));
        return;
      }

      const jobId = this.nextJobId++;

      const onAbort = () => {
        this.pending.delete(jobId);
        reject(new DOMException("Aborted", "AbortError"));
        // Worker stays alive — it will finish the current encode loop but
        // we just discard whatever it sends for this jobId.
      };

      this.pending.set(jobId, {
        resolve,
        reject,
        onProgress: options.onProgress,
        signal: options.signal,
        onAbort,
      });

      options.signal.addEventListener("abort", onAbort, { once: true });

      const worker = this.getWorker();
      worker.postMessage({ type: "run", jobId, payload });
    });
  }
}

/** Module-level singletons — one pool per worker script key. */
const _pools = new Map<string, WorkerPool<unknown, unknown>>();

export function getWorkerPool<TPayload, TResult>(
  poolId: string,
  createWorker: WorkerFactory
): WorkerPool<TPayload, TResult> {
  if (!_pools.has(poolId)) {
    _pools.set(
      poolId,
      new WorkerPool<TPayload, TResult>(createWorker) as unknown as WorkerPool<unknown, unknown>
    );
  }
  return _pools.get(poolId) as unknown as WorkerPool<TPayload, TResult>;
}
