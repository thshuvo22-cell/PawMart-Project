import React from 'react';
import MyContainer from './MyContainer';
import {
  FaHeart,
  FaShieldAlt,
  FaHandsHelping,
  FaPaw,
  FaArrowRight,
} from 'react-icons/fa';

const adoptionBenefits = [
  {
    number: '01',
    icon: FaHeart,
    title: 'Save a Life',
    description:
      'By adopting a pet from PawMart, you give an animal a second chance at life and a loving home.',
    accent: 'mint',
    detail: 'A second chance, a forever bond',
  },
  {
    number: '02',
    icon: FaShieldAlt,
    title: 'Healthy and Verified Pets',
    description:
      'All pets at PawMart are health-checked, vaccinated, and properly cared for, ensuring a safe adoption experience.',
    accent: 'sage',
    detail: 'Care and confidence come first',
  },
  {
    number: '03',
    icon: FaHandsHelping,
    title: 'Support Animal Welfare',
    description:
      'Your adoption helps PawMart continue rescuing and providing shelter to more animals in need.',
    accent: 'gold',
    detail: 'Every adoption makes a difference',
  },
  {
    number: '04',
    icon: FaPaw,
    title: 'Lifetime Guidance',
    description:
      'PawMart provides guidance and support for pet care, making sure you and your new pet enjoy a happy, healthy life together.',
    accent: 'seafoam',
    detail: 'Support beyond adoption day',
  },
];

const TipsSection = () => {
  return (
    <section className="pm-why-section" aria-labelledby="pm-why-title">
      <div className="pm-why-glow pm-why-glow-left" aria-hidden="true" />
      <div className="pm-why-glow pm-why-glow-right" aria-hidden="true" />
      <div className="pm-why-grid-pattern" aria-hidden="true" />

      <MyContainer className="pm-why-container">
        <div className="pm-why-heading">
          <span className="pm-why-eyebrow">
            <FaPaw aria-hidden="true" />
            <span>ADOPT WITH CONFIDENCE</span>
          </span>
          <h2 id="pm-why-title">
            Why Adopt from <span>PawMart?</span>
          </h2>
          <p>
            A more thoughtful way to welcome a companion into your life — with
            care, confidence and support at every step.
          </p>
          <div className="pm-why-heading-line" aria-hidden="true">
            <span />
          </div>
        </div>

        <div className="pm-why-cards">
          {adoptionBenefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                className={`pm-why-card pm-why-card-${benefit.accent}`}
                key={benefit.number}
              >
                <div className="pm-why-card-top">
                  <span className="pm-why-number">{benefit.number}</span>
                  <span className="pm-why-icon-wrap">
                    <Icon aria-hidden="true" />
                  </span>
                </div>

                <div className="pm-why-card-copy">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>

                <div className="pm-why-card-footer">
                  <span>{benefit.detail}</span>
                  <FaArrowRight aria-hidden="true" />
                </div>
                <span className="pm-why-card-shine" aria-hidden="true" />
              </article>
            );
          })}
        </div>

        <div className="pm-why-footnote">
          <span className="pm-why-footnote-dot" aria-hidden="true" />
          <span>Good beginnings. Happier lives. Stronger bonds.</span>
        </div>
      </MyContainer>

      <style>{`
        .pm-why-section {
          --why-cream: #f4f5ed;
          --why-muted: #c0cbbb;
          --why-sage: #b9c9ae;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(76px, 8vw, 116px) 0;
          color: var(--why-cream);
          background:
            radial-gradient(ellipse at 50% 0%, rgb(117 148 109 / 17%), transparent 46%),
            linear-gradient(135deg, #101a14 0%, #17271d 52%, #1d3023 100%);
        }

        .pm-why-glow {
          position: absolute;
          z-index: -1;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: .24;
          pointer-events: none;
        }

        .pm-why-glow-left {
          top: 18%;
          left: -250px;
          background: #718f68;
        }

        .pm-why-glow-right {
          right: -250px;
          bottom: -12%;
          background: #8b9972;
          opacity: .34;
        }

        .pm-why-grid-pattern {
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: .075;
          pointer-events: none;
          background-image:
            linear-gradient(rgb(255 255 255 / 12%) 1px, transparent 1px),
            linear-gradient(90deg, rgb(255 255 255 / 12%) 1px, transparent 1px);
          background-size: 68px 68px;
          mask-image: linear-gradient(180deg, transparent, black 20%, black 78%, transparent);
        }

        .pm-why-container {
          position: relative;
          z-index: 1;
          padding-right: 22px;
          padding-left: 22px;
        }

        .pm-why-heading {
          max-width: 760px;
          margin: 0 auto clamp(36px, 4.5vw, 58px);
          text-align: center;
        }

        .pm-why-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 14px;
          border: 1px solid rgb(225 239 218 / 19%);
          border-radius: 999px;
          background: linear-gradient(135deg, rgb(255 255 255 / 12%), rgb(255 255 255 / 4%));
          color: #dce8d5;
          box-shadow: inset 0 1px 0 rgb(255 255 255 / 12%), 0 10px 30px rgb(0 0 0 / 13%);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .17em;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .pm-why-eyebrow svg {
          color: #c5d7b8;
          font-size: 13px;
        }

        .pm-why-heading h2 {
          margin: 19px 0 13px;
          color: #f7f8f2;
          font-size: clamp(2rem, 4vw, 3.25rem);
          font-weight: 850;
          line-height: 1.1;
          letter-spacing: -.045em;
        }

        .pm-why-heading h2 span {
          color: #b9cda9;
        }

        .pm-why-heading > p {
          max-width: 620px;
          margin: 0 auto;
          color: var(--why-muted);
          font-size: clamp(.92rem, 1.25vw, 1.04rem);
          line-height: 1.8;
        }

        .pm-why-heading-line {
          width: 76px;
          height: 2px;
          margin: 24px auto 0;
          overflow: hidden;
          border-radius: 99px;
          background: rgb(255 255 255 / 10%);
        }

        .pm-why-heading-line span {
          display: block;
          width: 48px;
          height: 100%;
          margin: 0 auto;
          border-radius: inherit;
          background: linear-gradient(90deg, #91a984, #d1dfc5);
          box-shadow: 0 0 14px rgb(185 205 169 / 42%);
        }

        .pm-why-cards {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .pm-why-card {
          --why-accent: #bed1b2;
          position: relative;
          display: flex;
          min-height: 310px;
          flex-direction: column;
          overflow: hidden;
          padding: clamp(22px, 2.2vw, 30px);
          border: 1px solid rgb(236 245 230 / 17%);
          border-radius: 23px;
          background:
            linear-gradient(145deg, rgb(255 255 255 / 11%), rgb(255 255 255 / 4%) 54%, rgb(255 255 255 / 6%)),
            rgb(224 238 216 / 4%);
          box-shadow:
            0 22px 55px rgb(0 0 0 / 20%),
            0 0 30px color-mix(in srgb, var(--why-accent) 24%, transparent),
            inset 0 1px 0 rgb(255 255 255 / 15%);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease, background .35s ease;
          isolation: isolate;
        }

        .pm-why-card-mint { --why-accent: #92E7B9; }
        .pm-why-card-sage { --why-accent: #C8E6A8; }
        .pm-why-card-gold { --why-accent: #F2D087; }
        .pm-why-card-seafoam { --why-accent: #A9DEC7; }

        .pm-why-card::before {
          position: absolute;
          z-index: 0;
          top: -90px;
          right: -75px;
          width: 190px;
          height: 190px;
          border-radius: 50%;
          background: var(--why-accent);
          content: '';
          opacity: .21;
          filter: blur(42px);
          transition: opacity .35s ease, transform .45s ease;
        }

        .pm-why-card:hover {
          transform: translateY(-8px);
          border-color: color-mix(in srgb, var(--why-accent) 46%, transparent);
          background:
            linear-gradient(145deg, rgb(255 255 255 / 14%), rgb(255 255 255 / 6%) 54%, rgb(255 255 255 / 8%)),
            rgb(224 238 216 / 5%);
          box-shadow: 0 30px 65px rgb(0 0 0 / 27%), 0 0 42px color-mix(in srgb, var(--why-accent) 30%, transparent), inset 0 1px 0 rgb(255 255 255 / 19%);
        }

        .pm-why-card:hover::before {
          transform: scale(1.18);
          opacity: .16;
        }

        .pm-why-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 31px;
        }

        .pm-why-number {
          display: inline-flex;
          min-width: 48px;
          min-height: 34px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgb(255 255 255 / 15%);
          border-radius: 999px;
          background: rgb(255 255 255 / 7%);
          color: #dbe6d5;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .12em;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .pm-why-icon-wrap {
          display: inline-flex;
          width: 54px;
          height: 54px;
          flex: 0 0 54px;
          align-items: center;
          justify-content: center;
          border: 1px solid color-mix(in srgb, var(--why-accent) 40%, transparent);
          border-radius: 17px;
          background: linear-gradient(145deg, color-mix(in srgb, var(--why-accent) 19%, transparent), rgb(255 255 255 / 5%));
          color: var(--why-accent);
          box-shadow: inset 0 1px 0 rgb(255 255 255 / 18%), 0 8px 25px rgb(0 0 0 / 12%), 0 0 24px color-mix(in srgb, var(--why-accent) 25%, transparent);
          font-size: 21px;
        }

        .pm-why-card-copy h3 {
          margin: 0 0 12px;
          color: #f4f7ef;
          font-size: clamp(1.05rem, 1.35vw, 1.22rem);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -.02em;
        }

        .pm-why-card-copy p {
          margin: 0;
          color: #c1cdbd;
          font-size: .91rem;
          line-height: 1.78;
        }

        .pm-why-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: auto;
          padding-top: 22px;
          color: var(--why-accent);
          font-size: .73rem;
          font-weight: 700;
          letter-spacing: .015em;
        }

        .pm-why-card-footer svg {
          flex: 0 0 auto;
          font-size: 12px;
          transition: transform .25s ease;
        }

        .pm-why-card:hover .pm-why-card-footer svg {
          transform: translateX(4px);
        }

        .pm-why-card-shine {
          position: absolute;
          top: 0;
          left: 18px;
          width: 34%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgb(255 255 255 / 62%), transparent);
          opacity: .65;
        }

        .pm-why-footnote {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 30px;
          color: #aebda7;
          font-size: .78rem;
          font-weight: 650;
          letter-spacing: .035em;
          text-align: center;
        }

        .pm-why-footnote-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #b9cda9;
          box-shadow: 0 0 0 5px rgb(185 205 169 / 12%), 0 0 15px rgb(185 205 169 / 55%);
        }

        @media (max-width: 1080px) {
          .pm-why-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pm-why-card { min-height: 285px; }
        }

        @media (max-width: 600px) {
          .pm-why-section { padding: 68px 0 74px; }
          .pm-why-container { padding-right: 18px; padding-left: 18px; }
          .pm-why-heading { margin-bottom: 30px; }
          .pm-why-heading h2 { font-size: clamp(1.9rem, 9vw, 2.45rem); }
          .pm-why-heading > p { font-size: .9rem; line-height: 1.7; }
          .pm-why-cards { grid-template-columns: 1fr; gap: 14px; }
          .pm-why-card { min-height: 0; padding: 22px; border-radius: 20px; }
          .pm-why-card-top { margin-bottom: 22px; }
          .pm-why-card-copy p { font-size: .89rem; }
          .pm-why-card-footer { padding-top: 18px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pm-why-card,
          .pm-why-card::before,
          .pm-why-card-footer svg { transition: none !important; }
        }
      `}</style>
    </section>
  );
};

export default TipsSection;
