import React from 'react';
import { Link } from 'react-router';
import {
  FaPaw,
  FaArrowRight,
  FaHeart,
  FaShieldAlt,
  FaStar,
} from 'react-icons/fa';

const CTA = () => {
  return (
    <>
      <section className="pm-cta-section" aria-labelledby="pm-cta-title">
        <div className="pm-cta-glow pm-cta-glow-one" aria-hidden="true" />
        <div className="pm-cta-glow pm-cta-glow-two" aria-hidden="true" />
        <div className="pm-cta-paw-mark pm-cta-paw-mark-one" aria-hidden="true">
          <FaPaw />
        </div>
        <div className="pm-cta-paw-mark pm-cta-paw-mark-two" aria-hidden="true">
          <FaPaw />
        </div>

        <div className="pm-cta-container">
          <div className="pm-cta-panel">
            <div className="pm-cta-copy">
              <div className="pm-cta-eyebrow">
                <span className="pm-cta-eyebrow-icon"><FaPaw /></span>
                <span>CARE · COMMUNITY · WELLNESS</span>
              </div>

              <h2 id="pm-cta-title" className="pm-cta-title">
                Give Your Pet the Care They Truly <span>Deserve</span>
              </h2>

              <p className="pm-cta-description">
                From grooming to premium food &amp; accessories — PawMart connects you
                with trusted services and quality products, all in one place.
              </p>

              <div className="pm-cta-actions">
                <Link to="/food-accessories" className="pm-cta-primary-link">
                  <span>Explore Services</span>
                  <FaArrowRight aria-hidden="true" />
                </Link>
                <Link to="/login" className="pm-cta-secondary-link">
                  <FaHeart aria-hidden="true" />
                  <span>Join PawMart</span>
                </Link>
              </div>

              <div className="pm-cta-footnote">
                <span className="pm-cta-footnote-dot" />
                <span>A happier life for every paw, one caring step at a time.</span>
              </div>
            </div>

            <div className="pm-cta-visual" aria-hidden="true">
              <div className="pm-cta-orbit pm-cta-orbit-outer" />
              <div className="pm-cta-orbit pm-cta-orbit-inner" />
              <div className="pm-cta-glass-chip pm-cta-chip-top">
                <span className="pm-cta-chip-icon"><FaShieldAlt /></span>
                <span>
                  <strong>Pet-first care</strong>
                  <small>Made with love</small>
                </span>
              </div>

              <div className="pm-cta-paw-core">
                <span className="pm-cta-paw-halo" />
                <FaPaw />
                <span className="pm-cta-paw-spark spark-one"><FaStar /></span>
                <span className="pm-cta-paw-spark spark-two"><FaHeart /></span>
              </div>

              <div className="pm-cta-glass-chip pm-cta-chip-bottom">
                <span className="pm-cta-chip-icon"><FaHeart /></span>
                <span>
                  <strong>Love lives here</strong>
                  <small>For pets &amp; people</small>
                </span>
              </div>
              <span className="pm-cta-floating-dot dot-one" />
              <span className="pm-cta-floating-dot dot-two" />
              <span className="pm-cta-floating-dot dot-three" />
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .pm-cta-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4.5rem, 8vw, 7.5rem) 1rem;
          color: #f3f8f0;
          background:
            radial-gradient(ellipse at 12% 15%, rgba(104, 151, 112, .20), transparent 35%),
            radial-gradient(ellipse at 92% 85%, rgba(116, 151, 111, .16), transparent 34%),
            linear-gradient(135deg, #101b15 0%, #17291e 48%, #0d1913 100%);
        }

        .pm-cta-section::before,
        .pm-cta-section::after {
          content: '';
          position: absolute;
          z-index: -1;
          width: 27rem;
          height: 27rem;
          border: 1px solid rgba(207, 232, 203, .08);
          border-radius: 50%;
          pointer-events: none;
        }

        .pm-cta-section::before { top: -18rem; left: -11rem; }
        .pm-cta-section::after { right: -13rem; bottom: -20rem; width: 34rem; height: 34rem; }

        .pm-cta-container { position: relative; z-index: 1; width: min(100%, 1160px); margin: 0 auto; }

        .pm-cta-panel {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(290px, .85fr);
          align-items: center;
          gap: clamp(2rem, 5vw, 5rem);
          overflow: hidden;
          padding: clamp(2rem, 5vw, 4.5rem);
          border: 1px solid rgba(229, 246, 225, .22);
          border-radius: 32px;
          background: linear-gradient(135deg, rgba(255,255,255,.105), rgba(255,255,255,.035) 52%, rgba(190,220,183,.07));
          box-shadow: 0 30px 90px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.18);
          -webkit-backdrop-filter: blur(28px) saturate(145%);
          backdrop-filter: blur(28px) saturate(145%);
        }

        .pm-cta-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(125deg, rgba(208,239,199,.45), transparent 35%, transparent 68%, rgba(150,190,145,.28));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .pm-cta-copy { position: relative; z-index: 2; max-width: 650px; }
        .pm-cta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: .6rem;
          padding: .48rem .85rem .48rem .5rem;
          border: 1px solid rgba(196, 230, 190, .26);
          border-radius: 999px;
          background: rgba(219, 243, 211, .08);
          color: #cde8c6;
          font-size: .72rem;
          font-weight: 800;
          letter-spacing: .12em;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.11);
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
        }

        .pm-cta-eyebrow-icon {
          display: grid;
          width: 27px;
          height: 27px;
          place-items: center;
          border-radius: 50%;
          background: linear-gradient(145deg, #c7e8bb, #779b75);
          color: #183322;
          font-size: .78rem;
        }

        .pm-cta-title {
          margin: 1.45rem 0 1rem;
          max-width: 680px;
          color: #f6f8f2;
          font-size: clamp(2.2rem, 4.3vw, 4.15rem);
          font-weight: 850;
          line-height: 1.07;
          letter-spacing: -.045em;
          text-wrap: balance;
        }

        .pm-cta-title span {
          color: #bce2b2;
          background: linear-gradient(100deg, #e5f5dc 0%, #9fd39a 52%, #c6e8b9 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .pm-cta-description {
          max-width: 590px;
          margin: 0;
          color: rgba(237, 245, 233, .78);
          font-size: clamp(.98rem, 1.3vw, 1.08rem);
          line-height: 1.85;
        }

        .pm-cta-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .9rem; margin-top: 2rem; }
        .pm-cta-primary-link,
        .pm-cta-secondary-link {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          gap: .75rem;
          padding: .85rem 1.35rem;
          border-radius: 14px;
          text-decoration: none;
          font-size: .94rem;
          font-weight: 800;
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease, border-color .25s ease;
        }

        .pm-cta-primary-link {
          border: 1px solid rgba(231, 249, 224, .75);
          background: linear-gradient(135deg, #d4edc9, #9ec697);
          color: #1b3525;
          box-shadow: 0 12px 28px rgba(112, 164, 105, .22), inset 0 1px 0 rgba(255,255,255,.8);
        }

        .pm-cta-primary-link:hover { transform: translateY(-3px); box-shadow: 0 18px 34px rgba(112, 164, 105, .32); }
        .pm-cta-primary-link svg { transition: transform .25s ease; }
        .pm-cta-primary-link:hover svg { transform: translateX(4px); }

        .pm-cta-secondary-link {
          border: 1px solid rgba(229, 244, 224, .25);
          background: rgba(255,255,255,.075);
          color: #f0f6ed;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.12);
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
        }

        .pm-cta-secondary-link:hover { transform: translateY(-3px); border-color: rgba(205, 236, 194, .55); background: rgba(190, 225, 180, .13); }
        .pm-cta-footnote { display: flex; align-items: center; gap: .6rem; margin-top: 1.55rem; color: rgba(222, 237, 216, .62); font-size: .78rem; }
        .pm-cta-footnote-dot { width: 7px; height: 7px; border-radius: 50%; background: #a7d69b; box-shadow: 0 0 12px rgba(167,214,155,.85); }

        .pm-cta-visual { position: relative; display: grid; min-height: 360px; place-items: center; isolation: isolate; }
        .pm-cta-orbit { position: absolute; aspect-ratio: 1; border: 1px solid rgba(201, 232, 192, .17); border-radius: 50%; box-shadow: inset 0 0 35px rgba(173,218,164,.035), 0 0 35px rgba(173,218,164,.04); }
        .pm-cta-orbit-outer { width: min(92%, 350px); animation: pm-cta-spin 32s linear infinite; }
        .pm-cta-orbit-inner { width: min(70%, 265px); border-style: dashed; border-color: rgba(201, 232, 192, .2); animation: pm-cta-spin 24s linear infinite reverse; }

        .pm-cta-paw-core {
          position: relative;
          display: grid;
          width: 174px;
          height: 174px;
          place-items: center;
          border: 1px solid rgba(221, 246, 213, .42);
          border-radius: 48px;
          background: linear-gradient(145deg, rgba(215,244,204,.2), rgba(255,255,255,.045));
          color: #d9f0d0;
          font-size: 5.25rem;
          box-shadow: 0 22px 55px rgba(0,0,0,.22), 0 0 55px rgba(150,205,139,.15), inset 0 1px 0 rgba(255,255,255,.35);
          -webkit-backdrop-filter: blur(25px) saturate(150%);
          backdrop-filter: blur(25px) saturate(150%);
          transform: rotate(-7deg);
          animation: pm-cta-float 5s ease-in-out infinite;
        }

        .pm-cta-paw-halo { position: absolute; inset: 13px; border: 1px solid rgba(222,246,213,.2); border-radius: 38px; }
        .pm-cta-paw-core > svg { position: relative; z-index: 1; filter: drop-shadow(0 8px 17px rgba(160,218,149,.28)); }
        .pm-cta-paw-spark { position: absolute; display: grid; width: 33px; height: 33px; place-items: center; border: 1px solid rgba(225,245,218,.28); border-radius: 11px; background: rgba(234,248,228,.12); color: #d6edcc; font-size: .85rem; }
        .pm-cta-paw-spark.spark-one { top: -12px; right: -13px; }
        .pm-cta-paw-spark.spark-two { bottom: -10px; left: -14px; color: #e6d7a2; }

        .pm-cta-glass-chip { position: absolute; z-index: 3; display: flex; align-items: center; gap: .7rem; min-width: 190px; padding: .75rem .9rem; border: 1px solid rgba(226,245,220,.24); border-radius: 17px; background: rgba(236,248,231,.10); box-shadow: 0 14px 34px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.18); -webkit-backdrop-filter: blur(23px) saturate(145%); backdrop-filter: blur(23px) saturate(145%); }
        .pm-cta-chip-top { top: 22px; right: -4px; }
        .pm-cta-chip-bottom { bottom: 22px; left: -5px; }
        .pm-cta-chip-icon { display: grid; flex: 0 0 38px; width: 38px; height: 38px; place-items: center; border: 1px solid rgba(210,239,201,.2); border-radius: 12px; background: rgba(190,225,181,.13); color: #d1edc7; }
        .pm-cta-glass-chip strong, .pm-cta-glass-chip small { display: block; }
        .pm-cta-glass-chip strong { color: #f2f8ef; font-size: .78rem; font-weight: 800; }
        .pm-cta-glass-chip small { margin-top: .18rem; color: rgba(227,240,221,.62); font-size: .68rem; }

        .pm-cta-floating-dot { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: #c8e7bd; box-shadow: 0 0 18px rgba(195,235,183,.9); }
        .pm-cta-floating-dot.dot-one { top: 17%; left: 14%; }
        .pm-cta-floating-dot.dot-two { right: 12%; bottom: 20%; width: 5px; height: 5px; }
        .pm-cta-floating-dot.dot-three { top: 32%; right: 5%; width: 6px; height: 6px; }
        .pm-cta-glow { position: absolute; z-index: -1; width: 260px; height: 260px; border-radius: 50%; filter: blur(75px); opacity: .22; pointer-events: none; }
        .pm-cta-glow-one { top: 8%; left: 12%; background: #83b87b; }
        .pm-cta-glow-two { right: 10%; bottom: 4%; background: #668f6a; }
        .pm-cta-paw-mark { position: absolute; z-index: -1; color: rgba(207,236,199,.055); font-size: 6rem; transform: rotate(-18deg); pointer-events: none; }
        .pm-cta-paw-mark-one { top: 8%; right: 8%; }
        .pm-cta-paw-mark-two { bottom: 6%; left: 5%; font-size: 4.5rem; transform: rotate(18deg); }

        @keyframes pm-cta-spin { to { transform: rotate(360deg); } }
        @keyframes pm-cta-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -10px; } }

        @media (max-width: 850px) {
          .pm-cta-panel { grid-template-columns: 1fr; gap: 1.2rem; }
          .pm-cta-copy { max-width: 100%; }
          .pm-cta-visual { min-height: 315px; }
          .pm-cta-chip-top { right: max(2%, calc(50% - 185px)); }
          .pm-cta-chip-bottom { left: max(2%, calc(50% - 185px)); }
        }

        @media (max-width: 520px) {
          .pm-cta-section { padding: 3.5rem .85rem; }
          .pm-cta-panel { gap: 1rem; padding: 1.55rem 1.15rem 1.25rem; border-radius: 25px; }
          .pm-cta-eyebrow { font-size: .61rem; letter-spacing: .09em; }
          .pm-cta-title { margin-top: 1.15rem; font-size: clamp(2rem, 10vw, 2.65rem); }
          .pm-cta-description { font-size: .92rem; line-height: 1.7; }
          .pm-cta-actions { display: grid; grid-template-columns: 1fr; gap: .7rem; margin-top: 1.45rem; }
          .pm-cta-primary-link, .pm-cta-secondary-link { width: 100%; min-height: 49px; }
          .pm-cta-footnote { align-items: flex-start; font-size: .7rem; line-height: 1.5; }
          .pm-cta-visual { min-height: 265px; margin-top: .2rem; }
          .pm-cta-paw-core { width: 132px; height: 132px; border-radius: 38px; font-size: 4rem; }
          .pm-cta-paw-halo { border-radius: 29px; }
          .pm-cta-orbit-outer { width: 235px; }
          .pm-cta-orbit-inner { width: 185px; }
          .pm-cta-glass-chip { min-width: 154px; padding: .55rem .65rem; gap: .5rem; border-radius: 14px; }
          .pm-cta-chip-icon { flex-basis: 32px; width: 32px; height: 32px; border-radius: 10px; }
          .pm-cta-glass-chip strong { font-size: .69rem; }
          .pm-cta-glass-chip small { font-size: .61rem; }
          .pm-cta-chip-top { top: 3px; right: -2px; }
          .pm-cta-chip-bottom { bottom: 3px; left: -2px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pm-cta-orbit-outer, .pm-cta-orbit-inner, .pm-cta-paw-core { animation: none !important; }
        }
      `}</style>
    </>
  );
};

export default CTA;
