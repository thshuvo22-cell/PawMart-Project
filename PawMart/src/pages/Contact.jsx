import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import { FiArrowUpRight, FiClock, FiMessageCircle } from "react-icons/fi";

const contactDetails = [
  {
    icon: FaMapMarkerAlt,
    title: "Visit our space",
    detail: "123 PawMart Street, Dhaka, Bangladesh",
    note: "Our home for pet lovers",
    accent: "from-emerald-300/25 to-teal-400/5",
  },
  {
    icon: FaPhoneAlt,
    title: "Give us a call",
    detail: "+880 1234*567890",
    note: "We are happy to hear from you",
    accent: "from-sky-300/25 to-cyan-400/5",
  },
  {
    icon: FaEnvelope,
    title: "Send an email",
    detail: "support@pawmart.com",
    note: "For questions and general support",
    accent: "from-violet-300/25 to-fuchsia-400/5",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // The current project has no contact-message API yet. Keep the existing
    // local demo behavior without implying that a support inbox was contacted.
    console.log("PawMart contact form demo submission:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-base-100 text-base-content">
      {/* Ambient glassmorphism background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="absolute -right-40 top-[34rem] h-[30rem] w-[30rem] rounded-full bg-teal-400/10 blur-[110px]" />
        <div className="absolute bottom-20 left-1/3 h-72 w-72 rounded-full bg-lime-300/5 blur-[90px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(145,165,143,0.12),transparent_48%)]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="pm-glass-card relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-10 sm:py-16 lg:py-20">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-300/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="pm-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-200">
              <FiMessageCircle className="text-base" /> We are here for you
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s talk about <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-300 bg-clip-text text-transparent">happier pets.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-base-content/70 sm:text-lg sm:leading-8">
              Have a question, need a little guidance, or want to share feedback? Reach out to PawMart. We would love to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-base-content/65 sm:text-sm">
              <span className="pm-glass inline-flex items-center gap-2 rounded-full px-4 py-2"><FiClock /> Personal support</span>
              <span className="pm-glass inline-flex items-center gap-2 rounded-full px-4 py-2"><FaMapMarkerAlt /> Dhaka, Bangladesh</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact detail cards */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {contactDetails.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="pm-glass-card group rounded-[1.65rem] p-6 sm:p-7">
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br ${item.accent} text-2xl text-emerald-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition duration-300 group-hover:-translate-y-1 group-hover:scale-105 dark:text-emerald-100`}>
                  <Icon />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-base-content/50">{item.title}</p>
                <h2 className="mt-2 break-words text-lg font-bold tracking-tight sm:text-xl">{item.detail}</h2>
                <p className="mt-2 text-sm text-base-content/60">{item.note}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Message form */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 lg:px-8 lg:pb-24">
        <div className="flex flex-col justify-between gap-8">
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-200">
              <span className="h-px w-8 bg-emerald-500" /> Get in touch
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Your message matters <span className="text-emerald-600 dark:text-emerald-300">to us.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-base-content/65">
              Tell us what is on your mind. Share a question about the platform, a suggestion, or feedback that could make PawMart better for pets and their people.
            </p>
          </div>

          <div className="pm-glass-card rounded-[1.6rem] p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-xl text-emerald-700 dark:text-emerald-200"><FiMessageCircle /></div>
              <div>
                <h3 className="font-bold">A little note</h3>
                <p className="mt-1 text-sm leading-6 text-base-content/60">This contact form currently demonstrates the on-page interaction. It does not yet deliver messages to a support inbox.</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="pm-glass-card rounded-[1.8rem] p-5 sm:p-8 lg:p-9">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-200">Contact form</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Send us a message</h2>
              <p className="mt-2 text-sm text-base-content/60">All fields are required.</p>
            </div>
            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl text-emerald-600 dark:text-emerald-200 sm:flex"><FaPaperPlane /></div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-base-content/80">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                autoComplete="name"
                required
                className="pm-input bg-white/45 backdrop-blur-xl dark:bg-white/[0.06]"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-base-content/80">Email address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="pm-input bg-white/45 backdrop-blur-xl dark:bg-white/[0.06]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-base-content/80">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="How can we help you and your pet?"
              rows={6}
              required
              className="pm-input min-h-40 resize-y bg-white/45 backdrop-blur-xl dark:bg-white/[0.06]"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-5 text-base-content/50">Your details are only used here to demonstrate the contact form interaction.</p>
            <button type="submit" className="pm-glass-button w-full sm:w-auto">
              Send message <FaPaperPlane />
            </button>
          </div>

          {submitted && (
            <p role="status" aria-live="polite" className="mt-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
              Thank you! Your message has been noted in this demo.
            </p>
          )}
        </form>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-200">
              <span className="h-px w-8 bg-emerald-500" /> Find us
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">PawMart in <span className="text-emerald-600 dark:text-emerald-300">Dhaka.</span></h2>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Dhaka%2C%20Bangladesh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start text-sm font-bold text-emerald-700 transition hover:gap-3 dark:text-emerald-200 sm:self-auto"
          >
            Open in Google Maps <FiArrowUpRight />
          </a>
        </div>
        <div className="pm-glass-card overflow-hidden rounded-[1.8rem] p-2 sm:p-3">
          <div className="h-72 overflow-hidden rounded-[1.3rem] sm:h-96">
            <iframe
              title="PawMart Location in Dhaka"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8871340181283!2d90.39851841543103!3d23.750903984588932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c1b8f63edb83%3A0x579be6b79fdd1b71!2sDhaka!5e0!3m2!1sen!2sbd!4v1680000000000"
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
