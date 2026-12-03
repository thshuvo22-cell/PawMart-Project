import React from 'react';
import { FaPaw, FaDog, FaCat, FaCarrot, FaArrowUpRightFromSquare } from 'react-icons/fa6';

const servicesData = [
  {
    icon: <FaPaw />,
    title: 'Pet Grooming',
    desc: 'Professional grooming services for your pets.',
    number: '01',
    tag: 'CARE & WELLNESS',
    accent: 'mint',
  },
  {
    icon: <FaDog />,
    title: 'Pet Walking',
    desc: 'Daily walks to keep your pets healthy and happy.',
    number: '02',
    tag: 'ACTIVE LIFESTYLE',
    accent: 'sage',
  },
  {
    icon: <FaCat />,
    title: 'Pet Sitting',
    desc: 'Trusted pet sitting services while you are away.',
    number: '03',
    tag: 'LOVING SUPPORT',
    accent: 'seafoam',
  },
  {
    icon: <FaCarrot />,
    title: 'Pet Nutrition',
    desc: 'Healthy and balanced diet for your pets.',
    number: '04',
    tag: 'HEALTHY HABITS',
    accent: 'amber',
  },
];

const Services = () => {
  return (
    <section className="pm-services-v2" aria-labelledby="pm-services-title">
      <div className="pm-services-v2__ambient pm-services-v2__ambient--left" aria-hidden="true" />
      <div className="pm-services-v2__ambient pm-services-v2__ambient--right" aria-hidden="true" />
      <div className="pm-services-v2__inner">
        <header className="pm-services-v2__header">
          <span className="pm-services-v2__eyebrow">
            <span className="pm-services-v2__eyebrow-icon"><FaPaw /></span>
            CARE FOR EVERY COMPANION
          </span>
          <h2 id="pm-services-title">
            Our <span>Services</span>
          </h2>
          <p>
            Thoughtful care, trusted support, and everyday essentials to help your pet live a happier, healthier life.
          </p>
          <div className="pm-services-v2__divider" aria-hidden="true">
            <span />
            <FaPaw />
            <span />
          </div>
        </header>

        <div className="pm-services-v2__grid">
          {servicesData.map((service) => (
            <article
              key={service.number}
              className={`pm-service-card pm-service-card--${service.accent}`}
            >
              <div className="pm-service-card__top">
                <span className="pm-service-card__tag">{service.tag}</span>
                <span className="pm-service-card__number">{service.number}</span>
              </div>

              <div className="pm-service-card__icon-wrap" aria-hidden="true">
                <span className="pm-service-card__icon">{service.icon}</span>
                <span className="pm-service-card__icon-glow" />
              </div>

              <div className="pm-service-card__copy">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>

              <div className="pm-service-card__bottom" aria-hidden="true">
                <span className="pm-service-card__bottom-line" />
                <span className="pm-service-card__paw"><FaPaw /></span>
                <span className="pm-service-card__arrow"><FaArrowUpRightFromSquare /></span>
              </div>
              <span className="pm-service-card__orb" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .pm-services-v2 {
          --services-text: #f2f6ef;
          --services-muted: rgba(231, 239, 228, .70);
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4.5rem, 8vw, 7rem) 1rem;
          color: var(--services-text);
          background:
            radial-gradient(ellipse at 14% 16%, rgba(87, 143, 99, .19), transparent 34%),
            radial-gradient(ellipse at 88% 82%, rgba(63, 124, 101, .17), transparent 34%),
            linear-gradient(145deg, #101a15 0%, #17271e 50%, #111d17 100%);
        }
        .pm-services-v2::before,
        .pm-services-v2::after {
          position: absolute;
          z-index: -1;
          content: "";
          pointer-events: none;
          border: 1px solid rgba(226, 242, 224, .08);
          border-radius: 50%;
        }
        .pm-services-v2::before {
          width: 440px;
          height: 440px;
          top: -290px;
          left: -180px;
          box-shadow: 0 0 110px rgba(123, 176, 123, .10);
        }
        .pm-services-v2::after {
          width: 560px;
          height: 560px;
          right: -380px;
          bottom: -390px;
        }
        .pm-services-v2__ambient {
          position: absolute;
          z-index: -1;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: .24;
          pointer-events: none;
        }
        .pm-services-v2__ambient--left { top: 34%; left: -170px; background: #4c9870; }
        .pm-services-v2__ambient--right { right: -160px; bottom: 5%; background: #5c9870; }
        .pm-services-v2__inner { width: min(100%, 1240px); margin: 0 auto; }
        .pm-services-v2__header { max-width: 720px; margin: 0 auto 3rem; text-align: center; }
        .pm-services-v2__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 7px 14px 7px 8px;
          border: 1px solid rgba(224, 241, 220, .19);
          border-radius: 999px;
          color: #d8e8d2;
          background: linear-gradient(120deg, rgba(255,255,255,.11), rgba(255,255,255,.035));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 10px 28px rgba(0,0,0,.13);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: .18em;
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
        }
        .pm-services-v2__eyebrow-icon {
          display: grid;
          width: 25px;
          height: 25px;
          place-items: center;
          border: 1px solid rgba(255,255,255,.16);
          border-radius: 50%;
          color: #d9eed0;
          background: rgba(151, 190, 142, .17);
          font-size: 11px;
        }
        .pm-services-v2__header h2 {
          margin: 19px 0 0;
          color: #f7f8f3;
          font-size: clamp(2.15rem, 4vw, 3.65rem);
          font-weight: 850;
          line-height: 1.06;
          letter-spacing: -.055em;
          text-wrap: balance;
        }
        .pm-services-v2__header h2 span {
          color: #bad0b0;
          background: linear-gradient(100deg, #dcebd2 0%, #a9c89f 48%, #d1e4c7 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pm-services-v2__header p {
          max-width: 600px;
          margin: 15px auto 0;
          color: var(--services-muted);
          font-size: 14px;
          line-height: 1.85;
        }
        .pm-services-v2__divider { display: flex; width: 112px; align-items: center; justify-content: center; gap: 9px; margin: 23px auto 0; color: #c8dfbd; font-size: 13px; }
        .pm-services-v2__divider span { height: 1px; flex: 1; background: linear-gradient(90deg, transparent, rgba(197, 224, 184, .78)); }
        .pm-services-v2__divider span:last-child { transform: rotate(180deg); }
        .pm-services-v2__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 19px; }
        .pm-service-card {
          --card-accent: #91E7B8;
          --card-glow: rgba(67, 220, 139, .29);
          position: relative;
          display: flex;
          min-height: 300px;
          flex-direction: column;
          overflow: hidden;
          padding: 21px 21px 17px;
          border: 1px solid rgba(232, 244, 229, .17);
          border-radius: 25px;
          background: linear-gradient(145deg, rgba(255,255,255,.105), rgba(255,255,255,.035) 58%, rgba(255,255,255,.065));
          box-shadow: 0 18px 48px rgba(0,0,0,.18), 0 0 30px var(--card-glow), inset 0 1px 0 rgba(255,255,255,.17);
          -webkit-backdrop-filter: blur(25px) saturate(145%);
          backdrop-filter: blur(25px) saturate(145%);
          transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease, background .3s ease;
        }
        .pm-service-card--sage { --card-accent: #C8E6A8; --card-glow: rgba(160, 216, 105, .28); }
        .pm-service-card--seafoam { --card-accent: #A9DEC7; --card-glow: rgba(103, 205, 158, .28); }
        .pm-service-card--amber { --card-accent: #F2D087; --card-glow: rgba(236, 188, 83, .30); }
        .pm-service-card::after {
          position: absolute;
          z-index: 0;
          top: -62px;
          right: -58px;
          width: 190px;
          height: 190px;
          border-radius: 50%;
          background: var(--card-glow);
          filter: blur(42px);
          opacity: .72;
          content: "";
          pointer-events: none;
          transition: opacity .3s ease, transform .4s ease;
        }
        .pm-service-card:hover::after { opacity: 1; transform: scale(1.14); }
        .pm-service-card::before {
          position: absolute;
          top: -1px;
          left: 18%;
          width: 64%;
          height: 1px;
          content: "";
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
        }
        .pm-service-card:hover {
          transform: translateY(-8px);
          border-color: color-mix(in srgb, var(--card-accent) 52%, rgba(255,255,255,.2));
          background: linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.055) 58%, rgba(255,255,255,.09));
          box-shadow: 0 25px 60px rgba(0,0,0,.25), 0 0 48px var(--card-glow), inset 0 1px 0 rgba(255,255,255,.2);
        }
        .pm-service-card__top { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .pm-service-card__tag { color: rgba(229,239,225,.7); font-size: 8px; font-weight: 850; letter-spacing: .15em; }
        .pm-service-card__number { display: grid; width: 36px; height: 36px; place-items: center; border: 1px solid color-mix(in srgb, var(--card-accent) 40%, transparent); border-radius: 12px; color: var(--card-accent); background: color-mix(in srgb, var(--card-accent) 11%, transparent); font-size: 11px; font-weight: 850; }
        .pm-service-card__icon-wrap { position: relative; display: grid; width: 76px; height: 76px; place-items: center; margin: 23px 0 21px; }
        .pm-service-card__icon { position: relative; z-index: 1; display: grid; width: 68px; height: 68px; place-items: center; border: 1px solid color-mix(in srgb, var(--card-accent) 52%, transparent); border-radius: 21px; color: var(--card-accent); background: linear-gradient(145deg, color-mix(in srgb, var(--card-accent) 24%, transparent), rgba(255,255,255,.045)); box-shadow: 0 0 34px var(--card-glow), inset 0 1px 0 rgba(255,255,255,.2); filter: drop-shadow(0 0 7px var(--card-glow)); font-size: 25px; transition: transform .3s ease; }
        .pm-service-card:hover .pm-service-card__icon { transform: translateY(-3px) rotate(-5deg); }
        .pm-service-card__icon-glow { position: absolute; inset: 6px; border-radius: 50%; background: var(--card-glow); filter: blur(17px); }
        .pm-service-card__copy { position: relative; z-index: 1; }
        .pm-service-card__copy h3 { margin: 0; color: #f4f7f1; font-size: 19px; font-weight: 800; letter-spacing: -.025em; }
        .pm-service-card__copy p { margin: 9px 0 0; color: rgba(231,239,227,.72); font-size: 12px; line-height: 1.8; }
        .pm-service-card__bottom { position: relative; z-index: 1; display: flex; align-items: center; gap: 9px; margin-top: auto; padding-top: 22px; }
        .pm-service-card__bottom-line { height: 1px; flex: 1; background: linear-gradient(90deg, color-mix(in srgb, var(--card-accent) 48%, transparent), transparent); }
        .pm-service-card__paw { color: color-mix(in srgb, var(--card-accent) 76%, white); font-size: 13px; opacity: .82; }
        .pm-service-card__arrow { display: grid; width: 29px; height: 29px; place-items: center; border: 1px solid rgba(255,255,255,.15); border-radius: 10px; color: var(--card-accent); background: rgba(255,255,255,.06); font-size: 10px; transition: transform .25s ease, background .25s ease; }
        .pm-service-card:hover .pm-service-card__arrow { transform: translate(2px, -2px); background: rgba(255,255,255,.12); }
        .pm-service-card__orb { position: absolute; right: -48px; bottom: 30px; width: 150px; height: 150px; border: 1px solid color-mix(in srgb, var(--card-accent) 17%, transparent); border-radius: 50%; opacity: .55; pointer-events: none; }
        .pm-service-card__orb::before, .pm-service-card__orb::after { position: absolute; inset: 13px; border: 1px solid rgba(255,255,255,.055); border-radius: 50%; content: ""; }
        .pm-service-card__orb::after { inset: 28px; }
        @media (max-width: 1050px) { .pm-services-v2__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17px; } .pm-service-card { min-height: 280px; } }
        @media (max-width: 600px) { .pm-services-v2 { padding: 4.2rem 1rem; } .pm-services-v2__header { margin-bottom: 2.2rem; } .pm-services-v2__header p { font-size: 13px; } .pm-services-v2__grid { grid-template-columns: 1fr; gap: 14px; } .pm-service-card { min-height: 255px; padding: 19px; border-radius: 21px; } .pm-service-card__icon-wrap { margin: 18px 0 17px; } .pm-service-card__copy h3 { font-size: 18px; } }
        @media (prefers-reduced-motion: reduce) { .pm-service-card, .pm-service-card__icon, .pm-service-card__arrow { transition: none !important; } .pm-service-card:hover { transform: none; } }
      `}</style>
    </section>
  );
};

export default Services;
