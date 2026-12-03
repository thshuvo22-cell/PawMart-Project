import React from 'react';
import { Link } from 'react-router';
import './Footer.css';

const PawMark = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" className="pm-footer__paw-mark">
    <path
      d="M32 34.5c-7.7 0-16.2 8.1-14.5 15.7 1.3 5.5 7.2 6.4 14.5 3.6 7.3 2.8 13.2 1.9 14.5-3.6C48.2 42.6 39.7 34.5 32 34.5Z"
      fill="currentColor"
    />
    <ellipse cx="13.5" cy="27" rx="6.5" ry="9" transform="rotate(-24 13.5 27)" fill="currentColor" />
    <ellipse cx="27" cy="15.5" rx="6.2" ry="8.5" transform="rotate(-8 27 15.5)" fill="currentColor" />
    <ellipse cx="42" cy="16.5" rx="6.2" ry="8.5" transform="rotate(10 42 16.5)" fill="currentColor" />
    <ellipse cx="53" cy="29" rx="6.5" ry="9" transform="rotate(25 53 29)" fill="currentColor" />
  </svg>
);

const SocialIcon = ({ type }) => {
  if (type === 'x') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.63L5.38 22H2.25l7.25-8.29L1.8 2h6.4l4.43 6.96L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" fill="currentColor" />
      </svg>
    );
  }

  if (type === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.55 12 3.55 12 3.55s-7.55 0-9.4.53A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.53 9.4.53 9.4.53s7.55 0 9.4-.53a3 3 0 0 0 2.1-2.12A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.9V8.1L16.1 12l-6.55 3.9Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.8-.08-1.6-.12-2.4-.12-2.4 0-4.05 1.45-4.05 4.12v2.3H7.45V13h2.7v8h3.25Z" fill="currentColor" />
    </svg>
  );
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="pm-footer" aria-label="PawMart footer">
      <div className="pm-footer__ambient pm-footer__ambient--one" />
      <div className="pm-footer__ambient pm-footer__ambient--two" />
      <div className="pm-footer__paw-watermark pm-footer__paw-watermark--one"><PawMark /></div>
      <div className="pm-footer__paw-watermark pm-footer__paw-watermark--two"><PawMark /></div>

      <div className="pm-footer__container">
        <div className="pm-footer__panel">
          <section className="pm-footer__brand" aria-labelledby="pm-footer-brand-title">
            <Link to="/" className="pm-footer__brand-link" aria-label="PawMart home">
              <span className="pm-footer__brand-icon"><PawMark /></span>
              <span className="pm-footer__brand-copy">
                <span id="pm-footer-brand-title" className="pm-footer__brand-name">PawMart</span>
                <span className="pm-footer__brand-tagline">PET CARE &amp; ADOPTION</span>
              </span>
            </Link>

            <p className="pm-footer__description">
              PawMart connects local pet owners and buyers for adoption and pet care products.
              A happier, healthier life for every paw starts here.
            </p>

            <div className="pm-footer__promise">
              <span className="pm-footer__promise-dot" />
              A little more care for every companion
            </div>
          </section>

          <nav className="pm-footer__navigation" aria-label="Footer navigation">
            <p className="pm-footer__eyebrow">Explore PawMart</p>
            <h3 className="pm-footer__column-title">Quick links</h3>
            <ul className="pm-footer__link-list">
              <li><Link to="/">Home <span aria-hidden="true">↗</span></Link></li>
              <li><Link to="/contact">Contact <span aria-hidden="true">↗</span></Link></li>
              <li><Link to="/privacy">Privacy <span aria-hidden="true">↗</span></Link></li>
            </ul>
          </nav>

          <section className="pm-footer__social" aria-labelledby="pm-footer-social-title">
            <p className="pm-footer__eyebrow">Stay connected</p>
            <h3 id="pm-footer-social-title" className="pm-footer__column-title">Follow our journey</h3>
            <p className="pm-footer__social-copy">
              Pet stories, helpful moments and a community that cares.
            </p>
            <div className="pm-footer__social-links">
              <a
                className="pm-footer__social-link"
                href="https://x.com/settings/account"
                target="_blank"
                rel="noreferrer"
                aria-label="PawMart on X"
              >
                <SocialIcon type="x" />
              </a>
              <span className="pm-footer__social-link pm-footer__social-link--inactive" aria-label="YouTube">
                <SocialIcon type="youtube" />
              </span>
              <span className="pm-footer__social-link pm-footer__social-link--inactive" aria-label="Facebook">
                <SocialIcon type="facebook" />
              </span>
            </div>
            <span className="pm-footer__social-note">Follow us for more pawsitive updates</span>
          </section>
        </div>

        <div className="pm-footer__bottom">
          <span className="pm-footer__copyright">
            Copyright © {year} <span className="pm-footer__copyright-dot">·</span> All rights reserved by PawMart
          </span>
          <span className="pm-footer__bottom-note"><PawMark /> Made for pets, powered by care</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
