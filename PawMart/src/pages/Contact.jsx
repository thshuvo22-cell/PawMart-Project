import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import { FiArrowUpRight, FiClock, FiMessageCircle } from "react-icons/fi";
import "./Contact.css";

const contactDetails = [
  {
    icon: FaMapMarkerAlt,
    title: "Visit our space",
    detail: "123 PawMart Street, Dhaka, Bangladesh",
    note: "Our home for pet lovers",
    accent: "location",
  },
  {
    icon: FaPhoneAlt,
    title: "Give us a call",
    detail: "+880 1234*567890",
    note: "We are happy to hear from you",
    accent: "phone",
  },
  {
    icon: FaEnvelope,
    title: "Send an email",
    detail: "support@pawmart.com",
    note: "For questions and general support",
    accent: "email",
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
    // This remains a front-end demonstration; no support inbox is connected yet.
    console.log("PawMart contact form demo submission:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="pm-contact-page">
      <div className="pm-contact-ambient" aria-hidden="true">
        <span className="pm-contact-orb pm-contact-orb--one" />
        <span className="pm-contact-orb pm-contact-orb--two" />
        <span className="pm-contact-orb pm-contact-orb--three" />
        <span className="pm-contact-ring pm-contact-ring--one" />
        <span className="pm-contact-ring pm-contact-ring--two" />
      </div>

      <section className="pm-contact-shell pm-contact-hero-section">
        <div className="pm-contact-hero pm-contact-glass-panel">
          <span className="pm-contact-eyebrow">
            <FiMessageCircle /> We are here for you
          </span>
          <h1 className="pm-contact-hero-title">
            Let&apos;s talk about <span>happier pets.</span>
          </h1>
          <p className="pm-contact-hero-copy">
            Have a question, need a little guidance, or want to share feedback?
            Reach out to PawMart. We would love to hear from you.
          </p>
          <div className="pm-contact-hero-meta">
            <span><FiClock /> Personal support</span>
            <span><FaMapMarkerAlt /> Dhaka, Bangladesh</span>
          </div>
          <span className="pm-contact-hero-paw" aria-hidden="true">🐾</span>
        </div>
      </section>

      <section className="pm-contact-shell pm-contact-info-section" aria-label="Contact information">
        <div className="pm-contact-info-grid">
          {contactDetails.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className={`pm-contact-info-card pm-contact-info-card--${item.accent}`}>
                <div className="pm-contact-info-icon"><Icon /></div>
                <p className="pm-contact-overline">{item.title}</p>
                <h2>{item.detail}</h2>
                <p className="pm-contact-muted">{item.note}</p>
                <span className="pm-contact-card-glow" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="pm-contact-shell pm-contact-message-section">
        <div className="pm-contact-message-copy">
          <span className="pm-contact-section-kicker"><i /> Get in touch</span>
          <h2>Your message matters <span>to us.</span></h2>
          <p>
            Tell us what is on your mind. Share a question about the platform,
            a suggestion, or feedback that could make PawMart better for pets
            and their people.
          </p>

          <aside className="pm-contact-note pm-contact-glass-panel">
            <div className="pm-contact-note-icon"><FiMessageCircle /></div>
            <div>
              <h3>A little note</h3>
              <p>
                This contact form currently demonstrates the on-page interaction.
                It does not yet deliver messages to a support inbox.
              </p>
            </div>
          </aside>
        </div>

        <form onSubmit={handleSubmit} className="pm-contact-form pm-contact-glass-panel">
          <div className="pm-contact-form-heading">
            <div>
              <p className="pm-contact-overline">Contact form</p>
              <h2>Send us a message</h2>
              <p className="pm-contact-muted">All fields are required.</p>
            </div>
            <div className="pm-contact-form-mark"><FaPaperPlane /></div>
          </div>

          <div className="pm-contact-field-grid">
            <div className="pm-contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>
            <div className="pm-contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="pm-contact-field pm-contact-message-field">
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="How can we help you and your pet?"
              rows={6}
              required
            />
          </div>

          <div className="pm-contact-form-footer">
            <p>Your details are only used here to demonstrate the contact form interaction.</p>
            <button type="submit" className="pm-contact-submit">
              Send message <FaPaperPlane />
            </button>
          </div>

          {submitted && (
            <p role="status" aria-live="polite" className="pm-contact-success">
              Thank you! Your message has been noted in this demo.
            </p>
          )}
        </form>
      </section>

      <section className="pm-contact-shell pm-contact-map-section">
        <div className="pm-contact-map-heading">
          <div>
            <span className="pm-contact-section-kicker"><i /> Find us</span>
            <h2>PawMart in <span>Dhaka.</span></h2>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Dhaka%2C%20Bangladesh"
            target="_blank"
            rel="noreferrer"
            className="pm-contact-map-link"
          >
            Open in Google Maps <FiArrowUpRight />
          </a>
        </div>
        <div className="pm-contact-map-frame pm-contact-glass-panel">
          <div className="pm-contact-map-window">
            <iframe
              title="PawMart Location in Dhaka"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8871340181283!2d90.39851841543103!3d23.750903984588932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c1b8f63edb83%3A0x579be6b79fdd1b71!2sDhaka!5e0!3m2!1sen!2sbd!4v1680000000000"
              title="PawMart location in Dhaka, Bangladesh"
              className="pm-contact-map-iframe"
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
