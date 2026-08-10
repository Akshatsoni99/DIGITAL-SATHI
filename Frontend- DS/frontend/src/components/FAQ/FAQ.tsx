function FAQ() {
  const faqs = [
    {
      question: "What is Digital Saathi?",
      answer:
        "Digital Saathi is designed to simplify government services, schemes, scholarships and document-related information through an easy-to-understand digital assistant.",
    },
    {
      question: "Will Digital Saathi automatically submit my applications?",
      answer:
        "Not by default. The system will explain the process and help prepare information. Any final submission or important action should remain under the user's control.",
    },
    {
      question: "How will scheme information stay updated?",
      answer:
        "We plan to use verified sources, structured records and a verification/update system so that important information can be reviewed when government rules or deadlines change.",
    },
    {
      question: "Can I use Digital Saathi for scholarships?",
      answer:
        "Yes. The planned system will match scholarships with relevant user information such as education level, state and other eligibility criteria.",
    },
    {
      question: "Is my personal information safe?",
      answer:
        "Privacy and security will be treated as a core part of the product. Sensitive information should only be collected when genuinely necessary and should be protected appropriately.",
    },
  ];

  return (
    <section id="faq" className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            FAQ
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Frequently asked
            <span className="text-cyan-400"> questions.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <summary className="cursor-pointer list-none font-semibold">
                {faq.question}
              </summary>

              <p className="mt-4 leading-7 text-gray-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
