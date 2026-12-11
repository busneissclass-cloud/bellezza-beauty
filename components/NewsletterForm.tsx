"use client";
import { useState } from "react";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) { setError("Please enter a valid email address."); return; }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className={compact ? "" : "border border-line bg-sand/70 px-6 py-10 text-center"}>
      <h2 className="font-display text-2xl md:text-3xl">The Bellezza Beauty Newsletter</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted">
        One thoughtful email with new guides, ingredient explainers, and product recommendations. No spam, and you can unsubscribe at any time.
      </p>
      {submitted ? (
        <div role="status" className="mx-auto mt-6 max-w-md border border-sage/40 bg-card p-4 text-sm">
          <p className="font-semibold">Thank you — your request was noted.</p>
          <p className="mt-1 text-muted">
            Our newsletter provider is not connected yet, so your email has <strong>not</strong> been subscribed or stored.
            Once the owner connects a newsletter provider, this form will subscribe you properly. Please check back soon.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row" noValidate>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email" type="email" autoComplete="email" value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="Your email address"
            className="w-full border border-line bg-card px-4 py-3 text-sm focus:border-sage focus:outline-none" />
          <button type="submit" className="shrink-0 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage">Subscribe</button>
        </form>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-red-800">{error}</p>}
      <p className="mt-3 text-xs text-muted">
        Newsletter signup is integration-ready. No email provider is connected yet — see the Affiliate Disclosure and Privacy Policy for how subscriptions will be handled once connected.
      </p>
    </div>
  );
}
