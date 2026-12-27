const STEPS = [
  {
    step: '01',
    title: 'Market Foundations',
    description:
      'Build a solid grasp of order types, market participants, and how price discovery works.',
  },
  {
    step: '02',
    title: 'Technical & Price Action',
    description:
      'Read candlestick structure, trendlines, volume context, and multi-timeframe alignment.',
  },
  {
    step: '03',
    title: 'Risk & Psychology',
    description:
      'Apply strict position sizing, risk-to-reward rules, and emotional discipline checklists.',
  },
  {
    step: '04',
    title: 'Guided Chart Practice',
    description:
      'Review real historical setups and live market structure alongside academy mentors.',
  },
];

export default function LearningJourneySection() {
  return (
    <section
      id="journey"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="max-w-2xl space-y-gutter-xs">
          <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
            Learning Journey
          </span>
          <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
            A Clear Path from Beginner to Confident Analyst
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {STEPS.map((item) => (
            <div
              key={item.step}
              data-reveal="card"
              className="rounded-lg glass-card p-gutter-lg space-y-gutter-sm"
            >
              <span className="font-mono text-title-lg text-cyan">{item.step}</span>
              <h3 className="font-body text-title-lg text-white">{item.title}</h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
