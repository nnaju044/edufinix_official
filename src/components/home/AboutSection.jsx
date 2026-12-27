import Link from 'next/link';
import { BookOpen, Compass, Target } from 'lucide-react';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Structured Curriculum',
    description:
      'Step-by-step modules progressing from market fundamentals to multi-timeframe price action.',
  },
  {
    icon: Target,
    title: 'Risk-First Discipline',
    description:
      'Position sizing, stop-loss placement, and capital preservation taught before strategy execution.',
  },
  {
    icon: Compass,
    title: 'Guided Mentorship',
    description:
      'Interactive chart reviews and doubt-clearing sessions available in both online and offline cohorts.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 space-y-gutter-md">
            <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
              About EduFinix Academy
            </span>
            <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
              Financial Education Built on Clarity, Not Hype.
            </h2>
            <p data-reveal="text" className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
              EduFinix Academy equips learners with practical frameworks to read market structure,
              manage risk, and build independent analytical habits.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center font-body text-label-lg text-cyan hover:text-teal transition-colors"
            >
              Learn more about our approach &rarr;
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-reveal="card"
                  className="rounded-lg glass-card p-gutter-lg space-y-gutter-sm"
                >
                  <div className="w-10 h-10 rounded bg-deep-navy flex items-center justify-center text-cyan">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-body text-title-lg text-white">{pillar.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
