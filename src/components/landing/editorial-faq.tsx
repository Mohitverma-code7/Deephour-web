const faqs = [
  {
    question: "Which platforms does DeepHour support?",
    answer:
      "DeepHour is available for Android. Download it using the Get the App button.",
  },
  {
    question: "What is DeepHour?",
    answer:
      "DeepHour helps you organize daily tasks, stay focused with a timer, and build better productivity habits.",
  },
  {
    question: "How does the focus timer work?",
    answer:
      "Choose a task, set your focus duration, and work without distractions until the timer ends.",
  },
  {
    question: "Can I track my productivity?",
    answer:
      "Yes. DeepHour helps you track completed tasks and review your focus progress.",
  },
  {
    question: "Can I manage multiple tasks?",
    answer: "Yes. Create, organize, and manage your tasks in one place.",
  },
] as const;

export function EditorialFaq() {
  return (
    <section id="faq" className="border-b border-line">
      <div className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-5 font-serif text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight text-ink">
              Questions, answered plainly.
            </h2>
          </div>

          <dl className="lg:col-span-7 lg:col-start-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0"
              >
                <dt className="text-[0.98rem] font-semibold leading-7 text-ink">
                  {faq.question}
                </dt>
                <dd className="mt-2 max-w-[34rem] text-[0.9rem] leading-7 text-muted">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
