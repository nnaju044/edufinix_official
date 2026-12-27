'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Do I need prior trading or finance experience to join?',
    a: 'No. Our foundational modules start from market basics, order types, and chart reading before progressing to advanced price action and risk management.',
  },
  {
    q: 'Are classes available both online and offline?',
    a: 'Yes. You can choose between live interactive online batches and in-person offline classroom cohorts when submitting your admission enquiry.',
  },
  {
    q: 'Does EduFinix Academy provide investment tips or guaranteed returns?',
    a: 'No. EduFinix Academy is strictly an educational institution. We teach analytical frameworks, risk management, and trading discipline—never financial advice or guaranteed returns.',
  },
  {
    q: 'Which markets are covered in the curriculum?',
    a: 'We offer dedicated programs for Indian Stock Markets & Derivatives, Forex (Currency Markets), and Crypto & Digital Assets.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-4xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="space-y-gutter-xs text-center">
          <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
            FAQ
          </span>
          <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-gutter-sm">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                data-reveal="card"
                className="rounded-lg glass-card overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left font-body text-title-lg text-white hover:text-cyan transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-state-change ${
                      isOpen ? 'rotate-180 text-cyan' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-dark-on-surface-variant">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
