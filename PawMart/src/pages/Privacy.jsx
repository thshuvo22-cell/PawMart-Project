import React from "react";
import {
  FaUserShield,
  FaShieldAlt,
  FaLock,
  FaCookieBite,
  FaDatabase,
  FaShareAlt,
  FaUserCheck,
  FaFileContract,
  FaCopyright,
  FaSyncAlt,
  FaEnvelope,
  FaPaw,
} from "react-icons/fa";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import "./Privacy.css";

const policySections = [
  {
    id: "introduction",
    number: "01",
    icon: FaPaw,
    title: "Introduction",
    content:
      "Welcome to PetMart. Your privacy and trust are extremely important to us. This Privacy Policy and Terms of Service document explains how we collect, use, store, and protect your personal information when you use our website, services, and products. By accessing or using PetMart, you agree to the practices described in this policy.",
  },
  {
    id: "information-we-collect",
    number: "02",
    icon: FaDatabase,
    title: "Information We Collect",
    content:
      "We collect information to provide better services to our users. This includes personal information such as your name, email address, phone number, shipping address, and payment details when you place an order or contact support. We may also collect non-personal data, including browser type, device information, IP address, and usage behavior to improve performance and user experience.",
  },
  {
    id: "how-we-use-information",
    number: "03",
    icon: FaUserCheck,
    title: "How We Use Your Information",
    content:
      "The information we collect is used to process orders, deliver products, provide customer support, and communicate important updates. We may also use your data to personalize your experience, recommend relevant products, and improve our website functionality. Your data helps us ensure security, prevent fraud, and comply with legal obligations.",
  },
  {
    id: "data-protection",
    number: "04",
    icon: FaLock,
    title: "Data Protection & Security",
    content:
      "PetMart takes data security seriously. We use industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. While no online platform can guarantee 100% security, we continuously update our systems and practices to safeguard your data.",
  },
  {
    id: "cookies",
    number: "05",
    icon: FaCookieBite,
    title: "Cookies & Tracking Technologies",
    content:
      "Our website uses cookies and similar technologies to enhance your browsing experience. Cookies allow us to remember your preferences, analyze traffic, and understand user behavior. You can control or disable cookies through your browser settings, but doing so may affect certain features of the site.",
  },
  {
    id: "sharing-information",
    number: "06",
    icon: FaShareAlt,
    title: "Sharing of Information",
    content:
      "We do not sell or rent your personal information to third parties. However, we may share data with trusted partners such as payment processors, delivery services, and analytics providers strictly for operational purposes. These partners are obligated to keep your information confidential and use it only to perform services on our behalf.",
  },
  {
    id: "user-responsibilities",
    number: "07",
    icon: FaUserCheck,
    title: "User Responsibilities",
    content:
      "By using PetMart, you agree to provide accurate and up-to-date information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Any misuse or unauthorized access should be reported to us immediately.",
  },
  {
    id: "terms-of-service",
    number: "08",
    icon: FaFileContract,
    title: "Terms of Service",
    content:
      "PetMart provides its services on an “as-is” basis. While we strive to ensure accuracy and availability, we do not guarantee uninterrupted access or error-free operation. We reserve the right to modify, suspend, or discontinue any part of our services at any time without prior notice.",
  },
  {
    id: "intellectual-property",
    number: "09",
    icon: FaCopyright,
    title: "Intellectual Property",
    content:
      "All content on PetMart, including text, images, logos, and design elements, is the intellectual property of PetMart and protected by copyright laws. Unauthorized use, reproduction, or distribution of our content is strictly prohibited without written permission.",
  },
  {
    id: "policy-changes",
    number: "10",
    icon: FaSyncAlt,
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy and Terms of Service from time to time to reflect changes in our practices or legal requirements. Any updates will be posted on this page, and continued use of the website indicates acceptance of the revised terms.",
  },
  {
    id: "contact-us",
    number: "11",
    icon: FaEnvelope,
    title: "Contact Us",
    content: (
      <>
        If you have any questions or concerns regarding this Privacy Policy or Terms of Service,
        please contact us at{" "}
        <a className="pm-privacy-email" href="mailto:support@petmart.com">
          support@petmart.com
        </a>
        . We are always happy to help and clarify any concerns you may have.
      </>
    ),
  },
];

const Privacy = () => {
  return (
    <main className="pm-privacy-page">
      <div className="pm-privacy-ambient" aria-hidden="true">
        <span className="pm-privacy-orb pm-privacy-orb-one" />
        <span className="pm-privacy-orb pm-privacy-orb-two" />
        <span className="pm-privacy-orb pm-privacy-orb-three" />
      </div>

      <section className="pm-privacy-hero">
        <div className="pm-privacy-hero-card">
          <div className="pm-privacy-hero-glow" aria-hidden="true" />
          <span className="pm-privacy-eyebrow">
            <FaUserShield /> Your trust matters
          </span>
          <div className="pm-privacy-hero-icon">
            <FaShieldAlt />
          </div>
          <h1>
            Privacy Policy <span>&amp; Terms</span>
          </h1>
          <p>
            Clear information about how we collect, use, and protect your information while you
            explore PawMart.
          </p>
          <div className="pm-privacy-trust-row">
            <span><FiCheckCircle /> Privacy awareness</span>
            <span><FiCheckCircle /> Account responsibility</span>
            <span><FiCheckCircle /> Clear terms</span>
          </div>
        </div>
      </section>

      <section className="pm-privacy-layout">
        <aside className="pm-privacy-index pm-privacy-glass">
          <div className="pm-privacy-index-heading">
            <span className="pm-privacy-index-icon"><FaFileContract /></span>
            <div>
              <p>On this page</p>
              <h2>Policy guide</h2>
            </div>
          </div>
          <nav aria-label="Privacy policy sections">
            {policySections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="pm-privacy-index-link">
                <span>{section.number}</span>
                <span>{section.title}</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="pm-privacy-index-note">
            <FaLock />
            <p>Take a moment to review the information below.</p>
          </div>
        </aside>

        <div className="pm-privacy-content">
          <div className="pm-privacy-intro pm-privacy-glass">
            <span className="pm-privacy-small-label">A note from PawMart</span>
            <h2>Transparency builds trust.</h2>
            <p>
              This page brings together the privacy and service information provided for PawMart.
              Use the section guide to move directly to a topic, or read through the policy at your
              own pace.
            </p>
          </div>

          {policySections.map((section) => {
            const Icon = section.icon;
            return (
              <article className="pm-privacy-section pm-privacy-glass" id={section.id} key={section.id}>
                <div className="pm-privacy-section-topline">
                  <span className="pm-privacy-section-number">{section.number}</span>
                  <span className="pm-privacy-section-icon"><Icon /></span>
                </div>
                <h2>{section.title}</h2>
                <p>{section.content}</p>
              </article>
            );
          })}

          <div className="pm-privacy-updated pm-privacy-glass">
            <FaShieldAlt />
            <span>Last updated: January 2027</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Privacy;
