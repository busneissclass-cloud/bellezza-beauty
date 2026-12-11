"use client";
import { useState } from "react";
import { SOCIAL } from "@/lib/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General question");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Please enter a valid email address.";
    if (message.trim().length < 10) errs.message = "Please write a message of at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  }

  return (
    <div>
      <p className="mt-4 leading-relaxed text-muted">
        Questions, corrections, or suggestions? We read every message. For the fastest answer, check the{" "}
        <a href="/blog" className="font-semibold underline">blog</a> first — your question may already be answered there.
      </p>
      <p className="mt-3 text-sm text-muted">
        You can also reach Bellezza Beauty on{" "}
        <a href={SOCIAL.pinterest} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Pinterest</a>,{" "}
        <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Instagram</a>, or{" "}
        <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Facebook</a>.
      </p>
      {submitted ? (
        <div role="status" className="mt-8 border border-sage/40 bg-card p-6">
          <h2 className="font-display text-2xl">Thank you for your message.</h2>
          <p className="mt-2 leading-relaxed text-muted">
            Our contact form is not connected to a backend yet, so your message has <strong>not</strong> been sent or stored.
            Once the owner connects a contact-form service, this form will deliver messages properly. Please reach out through our social profiles in the meantime.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold">Your name</label>
            <input id="contact-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full border border-line bg-card px-4 py-3 text-sm focus:border-sage focus:outline-none" />
            {errors.name && <p role="alert" className="mt-1 text-sm text-red-800">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold">Your email</label>
            <input id="contact-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-line bg-card px-4 py-3 text-sm focus:border-sage focus:outline-none" />
            {errors.email && <p role="alert" className="mt-1 text-sm text-red-800">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-semibold">Subject</label>
            <select id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)}
              className="mt-1 w-full border border-line bg-card px-4 py-3 text-sm focus:border-sage focus:outline-none">
              <option>General question</option>
              <option>Correction to an article</option>
              <option>Product or brand inquiry</option>
              <option>Partnership or sponsored content</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold">Message</label>
            <textarea id="contact-message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full border border-line bg-card px-4 py-3 text-sm focus:border-sage focus:outline-none" />
            {errors.message && <p role="alert" className="mt-1 text-sm text-red-800">{errors.message}</p>}
          </div>
          <button type="submit" className="bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage">Send Message</button>
          <p className="text-xs text-muted">
            This form is not yet connected to a backend. Messages are validated in your browser and are not sent or stored until a form service is connected.
          </p>
        </form>
      )}
    </div>
  );
}
