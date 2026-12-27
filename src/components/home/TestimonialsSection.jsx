const FEEDBACK_PLACEHOLDERS = [
  {
    id: 'cohort-1',
    quote:
      'Verified student testimonials will be published here once approved by the academy.',
    label: 'Cohort Feedback Placeholder',
    program: 'Stock Market Mastery',
  },
  {
    id: 'cohort-2',
    quote:
      'Verified student testimonials will be published here once approved by the academy.',
    label: 'Cohort Feedback Placeholder',
    program: 'Forex Trading Program',
  },
  {
    id: 'cohort-3',
    quote:
      'Verified student testimonials will be published here once approved by the academy.',
    label: 'Cohort Feedback Placeholder',
    program: 'Crypto & Digital Assets',
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="max-w-2xl space-y-gutter-xs">
          <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
            Student Perspectives
          </span>
          <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
            Learner Feedback
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {FEEDBACK_PLACEHOLDERS.map((item) => (
            <blockquote
              key={item.id}
              data-reveal="card"
              className="flex flex-col justify-between rounded-lg glass-card p-gutter-lg space-y-gutter-md"
            >
              <p className="font-body text-body-md text-dark-on-surface-variant italic">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="pt-gutter-sm border-t border-dark-outline-variant/60 flex items-center justify-between">
                <span className="font-body text-label-sm text-white">{item.label}</span>
                <span className="font-body text-label-sm text-teal">{item.program}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
