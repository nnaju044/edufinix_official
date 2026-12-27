'use client';

import { useState } from 'react';

export default function AdmissionsSection() {
  const [status, setStatus] = useState('idle');

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitted');
  }

  return (
    <section
      id="admissions"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="space-y-gutter-xs text-center">
          <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
            Admissions
          </span>
          <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
            Start Your Learning Journey
          </h2>
          <p data-reveal="text" className="font-body text-body-md text-dark-on-surface-variant">
            Share your details and our academic counselors will reach out with batch schedules and
            syllabus details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          data-reveal="card"
          className="rounded-lg glass-card-strong p-gutter-lg lg:p-gutter-xl space-y-gutter-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="space-y-1.5">
              <label htmlFor="adm-name" className="block font-body text-label-lg text-white">
                Full Name
              </label>
              <input
                id="adm-name"
                name="name"
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 text-white placeholder:text-dark-outline focus:outline-none focus:border-cyan"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adm-phone" className="block font-body text-label-lg text-white">
                Phone Number
              </label>
              <input
                id="adm-phone"
                name="phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 text-white placeholder:text-dark-outline focus:outline-none focus:border-cyan"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="space-y-1.5">
              <label htmlFor="adm-email" className="block font-body text-label-lg text-white">
                Email Address
              </label>
              <input
                id="adm-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 text-white placeholder:text-dark-outline focus:outline-none focus:border-cyan"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adm-course" className="block font-body text-label-lg text-white">
                Course Interest
              </label>
              <select
                id="adm-course"
                name="course"
                defaultValue="stock-market-mastery"
                className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan"
              >
                <option value="stock-market-mastery">Stock Market Mastery</option>
                <option value="forex-trading">Forex Trading Program</option>
                <option value="crypto-digital-assets">Crypto &amp; Digital Assets</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block font-body text-label-lg text-white">Preferred Mode</span>
            <div className="flex items-center gap-gutter-lg pt-1">
              <label className="inline-flex items-center gap-2 font-body text-body-md text-dark-on-surface-variant cursor-pointer">
                <input
                  type="radio"
                  name="mode"
                  value="online"
                  defaultChecked
                  className="accent-cyan"
                />
                <span>Online</span>
              </label>
              <label className="inline-flex items-center gap-2 font-body text-body-md text-dark-on-surface-variant cursor-pointer">
                <input type="radio" name="mode" value="offline" className="accent-cyan" />
                <span>Offline</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded bg-cyan text-dark-on-primary font-body text-label-lg hover:bg-teal transition-colors duration-state-change"
          >
            Submit Admission Enquiry
          </button>

          {status === 'submitted' && (
            <p className="font-body text-body-sm text-teal text-center">
              Enquiry captured in UI preview. Live CRM submission will be wired in Phase 5.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
