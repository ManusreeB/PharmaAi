import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { storage } from '../utils/storage.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters in your message.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const existing = storage.getContactMessages();
    storage.saveContactMessages([
      { ...form, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() },
      ...existing,
    ]);

    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="animate-fade-in mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0284C7] ring-1 ring-sky-100">
          <MessageSquare className="h-3.5 w-3.5" />
          Student Feedback &amp; Inquiries
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Contact Us
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Suggest a new drug monograph, report a study typo, or share feedback to make PharmaAI even
          more helpful for B.Pharmacy learners.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                Thank you for reaching out!
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-slate-600">
                Your message has been saved locally in this demo build. In a deployed setup, you can
                connect this form to Formspree, Supabase, or your college email backend.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-xl bg-[#0284C7] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Priya Reddy"
                    className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-sky-100 ${
                      errors.name ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50 focus:border-[#0284C7] focus:bg-white'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-sky-100 ${
                      errors.email ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50 focus:border-[#0284C7] focus:bg-white'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-xs font-semibold text-slate-700">
                  Subject
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g., Feature suggestion or drug entry request"
                  className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-sky-100 ${
                    errors.subject ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50 focus:border-[#0284C7] focus:bg-white'
                  }`}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your question, suggestion, or feedback..."
                  className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-sky-100 ${
                    errors.message ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50 focus:border-[#0284C7] focus:bg-white'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0369A1]"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info Sidebar */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="font-display text-base font-bold text-[#0F172A]">Project Info</h2>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <div>
                  <p className="font-semibold text-[#0F172A]">Bhaskar Pharmacy College</p>
                  <p>B.Pharmacy Student Education Initiative</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                <div>
                  <p className="font-semibold text-[#0F172A]">Creator</p>
                  <p>Manusree Bandari · First-Year B.Pharmacy</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 text-xs leading-relaxed text-slate-700">
            <p className="font-semibold text-[#0F172A]">Medical Emergencies</p>
            <p className="mt-1">
              Do not use this contact form for personal health issues or urgent medical advice.
              Contact a qualified physician, registered pharmacist, or emergency services directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
