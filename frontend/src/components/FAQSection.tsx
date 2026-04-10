type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  faqs: FAQItem[];
  heading?: string;
};

export default function FAQSection({
  faqs,
  heading = "Frequently asked questions",
}: FAQSectionProps) {
  return (
    <section className="rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
      <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">{heading}</h2>

      <div className="mt-4 grid gap-3">
        {faqs.map((faq, index) => (
          <details
            key={`${faq.question}-${index}`}
            className="group rounded-2xl border border-[#d4cfc4] bg-[#fffdf9] p-4"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[0.95rem] font-semibold leading-6 text-[#1c1a14] focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#e8672a] [&::-webkit-details-marker]:hidden [&::marker]:content-['']">
              <span>{faq.question}</span>
              <span
                className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full border border-[#d4cfc4] bg-[#fef0e8] font-black text-[#1c1a14] transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <div className="mt-3 text-sm leading-7 text-[#6b6760]">
              <p className="m-0">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}