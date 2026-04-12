export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl min-h-[120vh] px-4 py-10 sm:min-h-[130vh] sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-[#d4cfc4] bg-white p-6 shadow-[0_4px_24px_rgba(28,26,20,0.06)] sm:p-7">
        <div className="h-6 w-40 rounded-full bg-[#ede8df]" aria-hidden />
        <div className="mt-4 h-10 w-full max-w-[560px] rounded-xl bg-[#f7f3ec]" aria-hidden />
        <div className="mt-3 h-4 w-full max-w-[680px] rounded-full bg-[#ede8df]" aria-hidden />
        <div className="mt-2 h-4 w-full max-w-[600px] rounded-full bg-[#ede8df]" aria-hidden />

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="h-20 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" aria-hidden />
          <div className="h-20 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" aria-hidden />
        </div>

        <p className="mt-6 text-sm text-[#6b6760]">Loading next tool...</p>
      </section>

      <section className="mt-6 rounded-2xl border border-[#d4cfc4] bg-white p-5 sm:p-6" aria-hidden>
        <div className="h-5 w-44 rounded-full bg-[#ede8df]" />
        <div className="mt-3 h-4 w-full max-w-[680px] rounded-full bg-[#ede8df]" />
        <div className="mt-2 h-4 w-full max-w-[620px] rounded-full bg-[#ede8df]" />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="h-24 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" />
          <div className="h-24 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" />
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-[#d4cfc4] bg-white p-5 sm:p-6" aria-hidden>
        <div className="h-5 w-36 rounded-full bg-[#ede8df]" />
        <div className="mt-4 h-16 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" />
        <div className="mt-3 h-16 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" />
        <div className="mt-3 h-16 rounded-2xl border border-[#ece7dd] bg-[#fffdf9]" />
      </section>
    </div>
  );
}
