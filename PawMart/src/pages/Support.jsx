import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaHeadset,
  FaQuestionCircle,
  FaPaw,
  FaHeart,
  FaRegClock,
  FaShieldAlt,
} from "react-icons/fa";
import { FiArrowUpRight, FiChevronDown, FiMessageCircle, FiSend } from "react-icons/fi";
import "./Support.css";

const faqs = [
  {
    question: "How can I track my order?",
    answer: "You can track your order by logging into your account and visiting 'My Orders'.",
  },
  {
    question: "What is the return policy?",
    answer:
      "You can return any product within 15 days of delivery. Ensure the product is unused and in original packaging.",
  },
  {
    question: "Do you provide pet nutrition guidance?",
    answer: "Yes! You can contact our support team for personalized nutrition advice.",
  },
];

const contactOptions = [
  {
    icon: FaPhoneAlt,
    eyebrow: "Talk to our team",
    title: "Call Us",
    value: "+880 1234*567890",
    note: "We are happy to hear from you",
    tone: "mint",
  },
  {
    icon: FaEnvelope,
    eyebrow: "Send us a note",
    title: "Email Support",
    value: "support@pawmart.com",
    note: "For questions and general support",
    tone: "blue",
    href: "mailto:support@pawmart.com",
  },
  {
    icon: FaHeadset,
    eyebrow: "Need a little help?",
    title: "Live Chat",
    value: "Chat with our support team 24/7",
    note: "A friendly place to ask your questions",
    tone: "gold",
  },
];

const guideParagraphs = [
  "Pets bring joy, companionship, and love into our lives, but they also require attention, care, and understanding. Ensuring the health and happiness of your furry friends involves multiple factors, including nutrition, exercise, mental stimulation, and regular veterinary care. A well-balanced diet tailored to your pet’s age, breed, and specific needs is essential. Always provide fresh water and avoid feeding harmful human foods. Exercise is equally important; regular walks, playtime, and interactive toys help maintain physical fitness and prevent behavioral issues.",
  "Grooming and hygiene play a significant role in a pet’s well-being. Brushing fur, trimming nails, and cleaning ears prevent infections and maintain comfort. For pets with long fur, regular grooming reduces mats and tangles. Vaccinations and routine health checks are crucial to prevent disease. Stay aware of common pet health problems and consult a veterinarian at the first sign of illness. Mental health is equally important: provide toys, puzzles, and social interaction to keep your pet engaged.",
  "Safety is another key aspect. Ensure your home is pet-proof, removing toxic plants, chemicals, and small objects that can be swallowed. During travel, use carriers or seatbelts designed for pets to prevent injury. Establishing a daily routine with consistent feeding, exercise, and training fosters trust and reduces stress. Socialization helps pets develop positive behaviors and adapt to new environments. By following these comprehensive steps, you ensure your pets live a long, healthy, and happy life, strengthening the bond between you and your beloved companions.",
];

const HelpSupportPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // The current project does not include a support-message API.
    // Keep the original local demo behavior and clearly label the result.
    console.log("PawMart support form demo submission:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="pm-support-page">
      <div className="pm-support-ambient" aria-hidden="true">
        <span className="pm-support-orb pm-support-orb-one" />
        <span className="pm-support-orb pm-support-orb-two" />
        <span className="pm-support-orb pm-support-orb-three" />
      </div>

      <section className="pm-support-hero">
        <div className="pm-support-hero-copy">
          <span className="pm-support-eyebrow"><FaPaw /> PawMart care desk</span>
          <h1>Here for you <span>&amp; your furry friends.</span></h1>
          <p>
            Find quick answers, explore helpful pet-care guidance, or reach out to the PawMart
            support team.
          </p>
          <div className="pm-support-hero-actions">
            <a className="pm-support-primary-btn" href="#support-form">
              Contact support <FiArrowUpRight />
            </a>
            <a className="pm-support-secondary-btn" href="#support-faq">
              Browse FAQs <FiChevronDown />
            </a>
          </div>
          <div className="pm-support-hero-proof">
            <span><FaHeart /> Pet-first help</span>
            <span><FaShieldAlt /> Helpful guidance</span>
            <span><FaRegClock /> Convenient support</span>
          </div>
        </div>
        <div className="pm-support-hero-art" aria-hidden="true">
          <div className="pm-support-art-glow" />
          <div className="pm-support-art-ring pm-support-art-ring-one" />
          <div className="pm-support-art-ring pm-support-art-ring-two" />
          <div className="pm-support-paw-main"><FaPaw /></div>
          <div className="pm-support-float-card pm-support-float-card-top">
            <span className="pm-support-float-icon"><FiMessageCircle /></span>
            <span><strong>We’re listening</strong><small>Your questions matter</small></span>
          </div>
          <div className="pm-support-float-card pm-support-float-card-bottom">
            <span className="pm-support-float-icon"><FaHeart /></span>
            <span><strong>Care comes first</strong><small>For every pet parent</small></span>
          </div>
        </div>
      </section>

      <section className="pm-support-contact-grid" aria-label="Support contact options">
        {contactOptions.map((option) => {
          const Icon = option.icon;
          const content = (
            <>
              <span className={`pm-support-contact-icon pm-support-tone-${option.tone}`}><Icon /></span>
              <span className="pm-support-contact-eyebrow">{option.eyebrow}</span>
              <strong>{option.title}</strong>
              <span className="pm-support-contact-value">{option.value}</span>
              <span className="pm-support-contact-note">{option.note}</span>
              <FiArrowUpRight className="pm-support-contact-arrow" />
            </>
          );
          return option.href ? (
            <a className="pm-support-contact-card" href={option.href} key={option.title}>{content}</a>
          ) : (
            <div className="pm-support-contact-card" key={option.title}>{content}</div>
          );
        })}
      </section>

      <section className="pm-support-guide-section">
        <div className="pm-support-section-heading">
          <span className="pm-support-eyebrow"><FaPaw /> Everyday essentials</span>
          <h2>Little things that make <span>a big difference.</span></h2>
          <p>A helpful reminder of the everyday habits that support a happier, healthier pet.</p>
        </div>
        <div className="pm-support-guide-card">
          <div className="pm-support-guide-aside">
            <span className="pm-support-guide-aside-icon"><FaHeart /></span>
            <span className="pm-support-guide-label">Pet care guide</span>
            <h3>Care is built in the everyday.</h3>
            <p>Nutrition, movement, grooming, safety and companionship all play a part.</p>
            <span className="pm-support-guide-paw"><FaPaw /></span>
          </div>
          <div className="pm-support-guide-copy">
            {guideParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="pm-support-faq-section" id="support-faq">
        <div className="pm-support-section-heading">
          <span className="pm-support-eyebrow"><FaQuestionCircle /> Quick answers</span>
          <h2>Frequently asked <span>questions.</span></h2>
          <p>Start with the answers pet parents ask for most often.</p>
        </div>
        <div className="pm-support-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <article className={`pm-support-faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
                <button
                  className="pm-support-faq-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`support-answer-${index}`}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span className="pm-support-faq-number">0{index + 1}</span>
                  <span className="pm-support-faq-question">{faq.question}</span>
                  <span className="pm-support-faq-chevron"><FiChevronDown /></span>
                </button>
                <div
                  className="pm-support-faq-answer-wrap"
                  id={`support-answer-${index}`}
                  hidden={!isOpen}
                >
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pm-support-form-section" id="support-form">
        <div className="pm-support-form-intro">
          <span className="pm-support-eyebrow"><FiSend /> Send a message</span>
          <h2>Still need a hand?</h2>
          <p>
            Share your question with us. This page currently uses a local demo form and does not
            send messages to a support inbox.
          </p>
          <div className="pm-support-form-note"><FaShieldAlt /> Your message stays in this browser demo.</div>
        </div>

        <form className="pm-support-form-card" onSubmit={handleSubmit}>
          <div className="pm-support-form-card-heading">
            <span className="pm-support-form-card-icon"><FiMessageCircle /></span>
            <div>
              <span>Contact form</span>
              <h3>How can we help?</h3>
            </div>
          </div>
          <label className="pm-support-field">
            <span>Your name</span>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </label>
          <label className="pm-support-field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </label>
          <label className="pm-support-field">
            <span>Your message</span>
            <textarea
              name="message"
              placeholder="Tell us how we can help..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </label>
          <button className="pm-support-submit-btn" type="submit">
            Submit message <FiArrowUpRight />
          </button>
          {submitted && (
            <p className="pm-support-demo-success" role="status">
              Thanks! Your message was captured in this local demo only; it has not been sent to a support inbox.
            </p>
          )}
        </form>
      </section>
    </main>
  );
};

export default HelpSupportPage;
