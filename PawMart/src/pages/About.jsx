import React from 'react';
import { Link } from 'react-router';
import {
  FiArrowUpRight,
  FiHeart,
  FiShield,
  FiUsers,
  FiCompass,
  FiBookOpen,
  FiMessageCircle,
  FiCheckCircle,
  FiTarget,
  FiStar,
} from 'react-icons/fi';
import { FaPaw } from 'react-icons/fa6';
import petCommunityImage from '../assets/pet1.jpg';
import kittenImage from '../assets/pawmart-cats-hero.webp';
import './About.css';

const principles = [
  {
    number: '01',
    icon: FiHeart,
    title: 'Put pets first',
    description:
      'Every experience should begin with a simple idea: make thoughtful, responsible care easier for the animals who depend on us.',
    tone: 'mint',
  },
  {
    number: '02',
    icon: FiCompass,
    title: 'Make discovery simple',
    description:
      'Bring pet discovery, useful services and everyday essentials into a clear, welcoming place for pet owners.',
    tone: 'blue',
  },
  {
    number: '03',
    icon: FiUsers,
    title: 'Grow through community',
    description:
      'Encourage pet owners to share experiences, find helpful information and feel supported along the way.',
    tone: 'gold',
  },
  {
    number: '04',
    icon: FiShield,
    title: 'Choose care with confidence',
    description:
      'Present information clearly so people can make considered decisions for the pets they welcome into their lives.',
    tone: 'violet',
  },
];

const journey = [
  {
    number: '01',
    icon: FiCompass,
    title: 'Explore',
    description: 'Browse pet listings, care services and useful everyday supplies in one place.',
  },
  {
    number: '02',
    icon: FiMessageCircle,
    title: 'Connect',
    description: 'Find the information and people you need before taking your next step.',
  },
  {
    number: '03',
    icon: FiHeart,
    title: 'Care',
    description: 'Keep your pet’s comfort, wellbeing and happiness at the centre of every choice.',
  },
];

const About = () => {
  return (
    <main className="pm-about-page">
      <div className="pm-about-glow pm-about-glow-one" aria-hidden="true" />
      <div className="pm-about-glow pm-about-glow-two" aria-hidden="true" />
      <div className="pm-about-paw pm-about-paw-one" aria-hidden="true"><FaPaw /></div>
      <div className="pm-about-paw pm-about-paw-two" aria-hidden="true"><FaPaw /></div>

      <section className="pm-about-hero pm-about-shell">
        <div className="pm-about-hero-copy">
          <span className="pm-about-eyebrow"><FaPaw /> THE STORY BEHIND PAWMART</span>
          <h1>
            A kinder corner of the internet for <span>pets and people.</span>
          </h1>
          <p className="pm-about-lead">
            PawMart brings pet discovery, everyday essentials and helpful care resources
            into one welcoming place. Whether you are preparing to welcome a pet or
            caring for one already at home, we want the journey to feel a little easier.
          </p>

          <div className="pm-about-hero-actions">
            <Link to="/petsSupplies" className="pm-about-button pm-about-button-primary">
              Explore PawMart <FiArrowUpRight />
            </Link>
            <Link to="/contact" className="pm-about-button pm-about-button-secondary">
              Get in touch <FiMessageCircle />
            </Link>
          </div>

          <div className="pm-about-trust-line">
            <span><FiCheckCircle /> Pet-first thinking</span>
            <span><FiCheckCircle /> Helpful resources</span>
            <span><FiCheckCircle /> Community-minded</span>
          </div>
        </div>

        <div className="pm-about-hero-visual">
          <div className="pm-about-image-frame">
            <img src={petCommunityImage} alt="A group of friendly dogs together" />
            <div className="pm-about-image-shade" />
            <div className="pm-about-image-caption">
              <span className="pm-about-caption-icon"><FiHeart /></span>
              <span>
                <strong>Every paw has a story</strong>
                <small>Care begins with connection</small>
              </span>
            </div>
          </div>
          <div className="pm-about-floating-note pm-about-note-top">
            <span className="pm-about-note-icon"><FaPaw /></span>
            <span><strong>Made for pet people</strong><small>Discover · Connect · Care</small></span>
          </div>
          <div className="pm-about-floating-photo">
            <img src={kittenImage} alt="Two kittens resting together" />
            <span><FiHeart /> Little moments matter</span>
          </div>
        </div>
      </section>

      <section className="pm-about-mission pm-about-shell">
        <div className="pm-about-section-heading">
          <span className="pm-about-eyebrow"><FiTarget /> OUR PURPOSE</span>
          <h2>Care should feel <span>connected.</span></h2>
          <p>
            Looking after a pet is made up of many little decisions. PawMart is designed
            to bring useful parts of that experience closer together, so owners can spend
            less time searching and more time caring.
          </p>
        </div>

        <div className="pm-about-mission-grid">
          <article className="pm-about-mission-card pm-about-mission-featured">
            <div className="pm-about-card-icon"><FiHeart /></div>
            <span className="pm-about-card-kicker">OUR MISSION</span>
            <h3>Make good pet care easier to discover.</h3>
            <p>
              We bring pet-related discovery, products, services and helpful information
              together in a friendly digital space for local pet owners.
            </p>
            <div className="pm-about-card-watermark"><FaPaw /></div>
          </article>

          <article className="pm-about-mission-card">
            <div className="pm-about-card-icon pm-about-icon-blue"><FiBookOpen /></div>
            <span className="pm-about-card-kicker">OUR PROMISE</span>
            <h3>Useful information, clearly presented.</h3>
            <p>
              We aim to make it easier to explore options, understand what is available
              and take an informed next step for your pet.
            </p>
          </article>
        </div>
      </section>

      <section className="pm-about-principles pm-about-shell">
        <div className="pm-about-section-heading pm-about-heading-wide">
          <span className="pm-about-eyebrow"><FiStar /> WHAT GUIDES US</span>
          <h2>Small details. <span>More thoughtful care.</span></h2>
          <p>Four principles shape the experience we want every pet owner to have on PawMart.</p>
        </div>

        <div className="pm-about-principle-grid">
          {principles.map(({ number, icon, title, description, tone }) => (
            <article className={`pm-about-principle-card tone-${tone}`} key={number}>
              <div className="pm-about-principle-top">
                <span className="pm-about-principle-icon">{React.createElement(icon)}</span>
                <span className="pm-about-principle-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="pm-about-principle-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="pm-about-journey pm-about-shell">
        <div className="pm-about-journey-panel">
          <div className="pm-about-section-heading">
            <span className="pm-about-eyebrow"><FaPaw /> THE PAWMART EXPERIENCE</span>
            <h2>One place for the <span>next step.</span></h2>
            <p>Start wherever you are in your pet-care journey.</p>
          </div>
          <div className="pm-about-journey-grid">
            {journey.map(({ number, icon, title, description }) => (
              <article className="pm-about-journey-card" key={number}>
                <div className="pm-about-journey-icon">{React.createElement(icon)}</div>
                <span className="pm-about-journey-number">STEP {number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pm-about-cta pm-about-shell">
        <div className="pm-about-cta-panel">
          <div className="pm-about-cta-orb" aria-hidden="true"><FaPaw /></div>
          <span className="pm-about-eyebrow"><FiHeart /> BETTER DAYS FOR EVERY PAW</span>
          <h2>Every great pet story starts <span>somewhere.</span></h2>
          <p>Take a look around PawMart and find the next helpful step for you and your companion.</p>
          <div className="pm-about-hero-actions">
            <Link to="/petsSupplies" className="pm-about-button pm-about-button-primary">
              Explore pets & supplies <FiArrowUpRight />
            </Link>
            <Link to="/contact" className="pm-about-button pm-about-button-secondary">
              Contact PawMart <FiMessageCircle />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
