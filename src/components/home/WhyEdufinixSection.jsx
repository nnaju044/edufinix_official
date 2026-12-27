import { CheckCircle2 } from 'lucide-react';

const REASONS = [
  {
    title: 'Practical Charting Over Theory',
    description: 'Every concept is demonstrated directly on real candlestick charts.',
  },
  {
    title: 'Flexible Learning Modes',
    description: 'Choose between interactive online cohorts or structured offline classroom sessions.',
  },
  {
    title: 'Capital Preservation First',
    description: 'Strict emphasis on risk management, position sizing, and avoiding over-leverage.',
  },
  {
    title: 'Transparent Education',
    description: 'No unrealistic profit promises—only repeatable analytical processes.',
  },
];

export default function WhyEdufinixSection() {
  return (
    <section
      id="why-edufinix"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="max-w-2xl space-y-gutter-xs">
          <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
            Why EduFinix
          </span>
          <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
            Built for Serious Learners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              data-reveal="card"
              className="flex items-start gap-gutter-md rounded-lg glass-card p-gutter-lg"
            >
              <CheckCircle2 className="w-6 h-6 text-teal shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="font-body text-title-lg text-white">{reason.title}</h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
