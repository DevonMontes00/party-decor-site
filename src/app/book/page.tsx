'use client';

// =============================================================
// Booking Page — Client Component
//
// This needs 'use client' because it uses React state (useState)
// and event handlers (onChange, onSubmit). In the App Router, any
// component that uses hooks or browser APIs must opt into client
// rendering. Server components are the default and better for
// performance, so you should only add 'use client' when you
// actually need interactivity.
// =============================================================

import { useState, FormEvent } from 'react';
import { PACKAGES, EVENT_CATEGORIES, formatPrice, DEPOSIT_PERCENTAGE } from '@/lib/data';
import type { EventCategory } from '@/types';

export default function BookPage() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [eventType, setEventType] = useState<EventCategory | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedPkg = PACKAGES.find((p) => p.id === selectedPackage);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Phase 3 — Send this to your API route, which creates
    // a Stripe Checkout Session and returns the URL.
    // For now, just simulate a submission.
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    console.log('Booking request:', data);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitted(true);
    setIsSubmitting(false);
  }

  if (submitted) {
    return (
      <section className="py-20 px-6 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-3xl font-display font-bold mb-4">Thank You!</h1>
          <p className="text-gray-600">
            We&apos;ve received your request and will reach out within 24 hours
            with a custom quote.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-display font-bold text-center mb-4">
          Book Your Event
        </h1>
        <p className="text-gray-500 text-center mb-10">
          Fill out the details below and we&apos;ll get back to you with a custom quote.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ── Contact Info ── */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-display font-semibold mb-2">
              Your Details
            </legend>
            <input
              name="customerName"
              type="text"
              required
              placeholder="Full name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition"
            />
            <input
              name="customerEmail"
              type="email"
              required
              placeholder="Email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition"
            />
            <input
              name="customerPhone"
              type="tel"
              required
              placeholder="Phone number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition"
            />
          </fieldset>

          {/* ── Event Details ── */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-display font-semibold mb-2">
              Event Details
            </legend>
            <input
              name="eventDate"
              type="date"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition"
            />
            <select
              name="eventType"
              required
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventCategory)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition bg-white"
            >
              <option value="">Select event type</option>
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            <input
              name="venueAddress"
              type="text"
              placeholder="Venue address (optional)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition"
            />
          </fieldset>

          {/* ── Package Selection ── */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-display font-semibold mb-2">
              Package Interest
            </legend>
            <select
              name="packageId"
              required
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition bg-white"
            >
              <option value="">Select a package</option>
              {PACKAGES.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name} — starting at {formatPrice(pkg.startingPrice)}
                </option>
              ))}
            </select>

            {selectedPkg && (
              <div className="p-4 bg-brand-50 rounded-lg text-sm">
                <p className="font-medium text-brand-800 mb-1">
                  Estimated deposit: {formatPrice(selectedPkg.startingPrice * DEPOSIT_PERCENTAGE)}
                </p>
                <p className="text-brand-600">
                  A 50% deposit secures your date. Final pricing may vary based on
                  customizations.
                </p>
              </div>
            )}
          </fieldset>

          {/* ── Additional Details ── */}
          <div>
            <label className="block text-lg font-display font-semibold mb-2">
              Tell Us More
            </label>
            <textarea
              name="details"
              rows={4}
              placeholder="Describe your vision — theme, colors, any specific elements you'd love..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-300 focus:border-brand-500 outline-none transition resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-brand-500 text-white rounded-lg font-medium text-lg hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Submitting...' : 'Request a Quote'}
          </button>
        </form>
      </div>
    </section>
  );
}
