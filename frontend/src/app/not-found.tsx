import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-[#d4cfc4] bg-white p-6 shadow-[0_4px_24px_rgba(28,26,20,0.06)] sm:p-7">
        <p className="inline-flex rounded-full border border-[#edcfbe] bg-[#fff3ed] px-2.5 py-1 text-[11px] font-semibold text-[#a34a24]">
          Error 404
        </p>

        <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-[#1c1a14] sm:text-4xl">
          Page not found
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#6b6760] sm:text-base">
          The page you requested does not exist or may have moved. Use one of the links below to continue.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] bg-[#fffdf9] px-4 py-2 text-sm font-semibold text-[#1c1a14] transition hover:-translate-y-0.5 hover:border-[#e8672a] hover:text-[#c75322]"
          >
            Go to Home
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] bg-[#fffdf9] px-4 py-2 text-sm font-semibold text-[#1c1a14] transition hover:-translate-y-0.5 hover:border-[#e8672a] hover:text-[#c75322]"
          >
            Open Blog
          </Link>
          <Link
            href="/image-converter"
            className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] bg-[#fffdf9] px-4 py-2 text-sm font-semibold text-[#1c1a14] transition hover:-translate-y-0.5 hover:border-[#e8672a] hover:text-[#c75322]"
          >
            Open Image Converter
          </Link>
        </div>
      </section>
    </div>
  );
}
