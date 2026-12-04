import React from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import img1 from '../assets/pet1.jpg';
import img2 from '../assets/pet2.jpeg';
import img3 from '../assets/3.jpg';

const slides = [
  {
    image: img1,
    alt: 'Rescue puppies waiting for a loving home',
    eyebrow: 'WELCOME TO PAWMART',
    title: 'Find Your Furry Friend Today!',
    description:
      'Discover lovely companions and everything your pet needs for a happier, healthier life.',
    primary: 'Explore Pets & Supplies',
    secondary: 'Join Our Community',
    note: 'A happier life starts with care',
    imageLabel: 'A home full of happy beginnings',
  },
  {
    image: img2,
    alt: 'A dog sharing a caring moment with people',
    eyebrow: 'ADOPTION & COMPASSION',
    title: 'Give a Pet a Forever Home',
    description:
      'Every little friend deserves love, care and a safe place to call home.',
    primary: 'Explore Pets',
    secondary: 'Join Our Community',
    note: 'Make room for one more best friend',
    imageLabel: 'Small acts of kindness change lives',
  },
  {
    image: img3,
    alt: 'A dog enjoying a walk with its owner',
    eyebrow: 'LOVE • CARE • COMMUNITY',
    title: 'Every Pet Deserves the Best',
    description:
      'Find trusted pet services, quality essentials and helpful care resources in one place.',
    primary: 'Explore Services',
    secondary: 'Discover PawMart',
    note: 'Everything they need, all in one place',
    imageLabel: 'Thoughtful care for every adventure',
  },
];

const Slider = () => {
  return (
    <section className="pm-home-hero relative isolate overflow-hidden" aria-label="PawMart featured stories">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop
        speed={900}
        autoplay={{
          delay: 5600,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="pm-home-hero-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            <div className="pm-home-hero-slide">
              {/* Soft blurred image layer gives the entire hero a cinematic depth. */}
              <img
                src={slide.image}
                alt=""
                aria-hidden="true"
                className="pm-home-hero-backdrop"
                loading={index === 0 ? 'eager' : 'lazy'}
                draggable="false"
              />
              <div className="pm-home-hero-shade" />
              <div className="pm-home-hero-orb pm-home-hero-orb-one" />
              <div className="pm-home-hero-orb pm-home-hero-orb-two" />
              <div className="pm-home-hero-grid" />

              <div className="pm-home-hero-inner">
                <div className="pm-home-hero-copy">
                  <div className="pm-home-hero-eyebrow">
                    <span className="pm-home-hero-eyebrow-dot" />
                    {slide.eyebrow}
                  </div>

                  <p className="pm-home-hero-kicker">A little more love. A lot more life.</p>

                  <h1>{slide.title}</h1>
                  <p className="pm-home-hero-description">{slide.description}</p>

                  <div className="pm-home-hero-actions">
                    <Link to={index === 2 ? "/food-accessories" : "/adopt"} className="pm-home-hero-primary">
                      {slide.primary}
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <Link to="/signup" className="pm-home-hero-secondary">
                      {slide.secondary}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>

                  <div className="pm-home-hero-trust-row" aria-label="PawMart values">
                    <span><i>✦</i> Pet care</span>
                    <span><i>✦</i> Trusted community</span>
                    <span><i>✦</i> Loving homes</span>
                  </div>
                </div>

                <div className="pm-home-hero-visual-wrap">
                  <div className="pm-home-hero-photo-frame">
                    <div className="pm-home-hero-photo-topline">
                      <span className="pm-home-hero-live-dot" />
                      <span>MADE FOR PET LOVERS</span>
                    </div>
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="pm-home-hero-photo"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      draggable="false"
                    />
                    <div className="pm-home-hero-photo-gradient" />
                    <div className="pm-home-hero-photo-caption">
                      <span className="pm-home-hero-caption-icon" aria-hidden="true">🐾</span>
                      <span>
                        <strong>{slide.imageLabel}</strong>
                        <small>{slide.note}</small>
                      </span>
                    </div>
                  </div>

                  <div className="pm-home-hero-float-card pm-home-hero-float-top">
                    <span className="pm-home-hero-float-icon">♡</span>
                    <span><strong>Care that connects</strong><small>Pets, people & community</small></span>
                  </div>
                  <div className="pm-home-hero-float-card pm-home-hero-float-bottom">
                    <span className="pm-home-hero-paw-mark">🐾</span>
                    <span><strong>Welcome home</strong><small>Your pet journey starts here</small></span>
                  </div>
                </div>
              </div>

              <div className="pm-home-hero-bottom-glow" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        .pm-home-hero {
          --hero-cream: #f5f3eb;
          --hero-sage: #c7d5bd;
          background: #132219;
          color: var(--hero-cream);
        }

        .pm-home-hero-swiper,
        .pm-home-hero-swiper .swiper-wrapper,
        .pm-home-hero-swiper .swiper-slide {
          height: auto;
        }

        .pm-home-hero-slide {
          position: relative;
          display: flex;
          min-height: clamp(650px, 76vh, 790px);
          align-items: center;
          overflow: hidden;
          padding: 86px clamp(22px, 5vw, 76px) 94px;
          isolation: isolate;
          background:
            radial-gradient(circle at 78% 24%, rgb(123 157 116 / 22%), transparent 31%),
            linear-gradient(125deg, #101a15 0%, #1d3024 54%, #263c2d 100%);
        }

        .pm-home-hero-backdrop {
          position: absolute;
          z-index: -3;
          inset: -5%;
          width: 110%;
          height: 110%;
          max-width: none;
          object-fit: cover;
          opacity: .19;
          filter: blur(7px) saturate(.72);
          transform: scale(1.03);
        }

        .pm-home-hero-shade {
          position: absolute;
          z-index: -2;
          inset: 0;
          background:
            linear-gradient(90deg, rgb(12 23 16 / 94%) 0%, rgb(17 32 22 / 86%) 43%, rgb(20 37 26 / 60%) 100%),
            linear-gradient(0deg, rgb(10 20 14 / 43%), transparent 42%, rgb(255 255 255 / 3%));
        }

        .pm-home-hero-grid {
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: .12;
          pointer-events: none;
          background-image: linear-gradient(rgb(255 255 255 / 8%) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 8%) 1px, transparent 1px);
          background-size: 74px 74px;
          mask-image: linear-gradient(90deg, transparent, black 35%, black 90%, transparent);
        }

        .pm-home-hero-orb {
          position: absolute;
          z-index: -1;
          border: 1px solid rgb(255 255 255 / 11%);
          border-radius: 999px;
          pointer-events: none;
        }
        .pm-home-hero-orb-one { width: 390px; height: 390px; top: -235px; left: 37%; box-shadow: 0 0 80px rgb(183 210 168 / 8%); }
        .pm-home-hero-orb-two { width: 560px; height: 560px; right: -310px; bottom: -390px; }

        .pm-home-hero-inner {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(360px, .92fr);
          align-items: center;
          gap: clamp(42px, 7vw, 110px);
          width: min(100%, 1320px);
          margin: 0 auto;
        }

        .pm-home-hero-copy { position: relative; z-index: 2; max-width: 650px; }
        .pm-home-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid rgb(255 255 255 / 20%);
          border-radius: 999px;
          background: linear-gradient(120deg, rgb(255 255 255 / 13%), rgb(255 255 255 / 5%));
          color: #e0e9d9;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .2em;
          box-shadow: 0 8px 25px rgb(0 0 0 / 13%), inset 0 1px 0 rgb(255 255 255 / 20%);
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
        }
        .pm-home-hero-eyebrow-dot,
        .pm-home-hero-live-dot { width: 8px; height: 8px; flex: 0 0 8px; border-radius: 50%; background: #b8d3a7; box-shadow: 0 0 0 4px rgb(184 211 167 / 13%), 0 0 15px rgb(184 211 167 / 60%); }
        .pm-home-hero-kicker { margin: 29px 0 12px; color: #b8cbb0; font-size: 12px; font-weight: 750; letter-spacing: .17em; text-transform: uppercase; }
        .pm-home-hero-copy h1 {
          max-width: 680px;
          margin: 0;
          color: #fbfcf8;
          font-size: clamp(2.75rem, 5.2vw, 5.15rem);
          font-weight: 850;
          letter-spacing: -.065em;
          line-height: .99;
          text-wrap: balance;
          text-shadow: 0 12px 35px rgb(0 0 0 / 24%);
        }
        .pm-home-hero-description { max-width: 540px; margin: 25px 0 0; color: rgb(244 247 239 / 76%); font-size: clamp( .96rem, 1.2vw, 1.1rem); line-height: 1.85; }
        .pm-home-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 13px; margin-top: 34px; }
        .pm-home-hero-primary,
        .pm-home-hero-secondary {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          gap: 15px;
          padding: 0 21px;
          border: 1px solid rgb(255 255 255 / 24%);
          border-radius: 15px;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease, border-color .25s ease;
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
        }
        .pm-home-hero-primary { color: #1c2a20; background: linear-gradient(135deg, #d5e0ca, #9eb394); box-shadow: 0 13px 30px rgb(0 0 0 / 20%), inset 0 1px 0 rgb(255 255 255 / 70%); }
        .pm-home-hero-primary:hover { transform: translateY(-3px); background: linear-gradient(135deg, #e5eddd, #b5c9aa); box-shadow: 0 18px 35px rgb(0 0 0 / 27%); }
        .pm-home-hero-secondary { color: #f7f9f4; background: rgb(255 255 255 / 8%); box-shadow: inset 0 1px 0 rgb(255 255 255 / 15%); }
        .pm-home-hero-secondary:hover { transform: translateY(-3px); background: rgb(255 255 255 / 15%); border-color: rgb(255 255 255 / 42%); }
        .pm-home-hero-primary span,
        .pm-home-hero-secondary span { font-size: 18px; line-height: 1; }

        .pm-home-hero-trust-row { display: flex; flex-wrap: wrap; gap: 10px 22px; margin-top: 35px; color: rgb(237 243 232 / 67%); font-size: 11px; font-weight: 650; letter-spacing: .02em; }
        .pm-home-hero-trust-row span { display: inline-flex; align-items: center; gap: 7px; }
        .pm-home-hero-trust-row i { color: #b9d1aa; font-size: 13px; font-style: normal; }

        .pm-home-hero-visual-wrap { position: relative; width: 100%; max-width: 570px; justify-self: end; padding: 20px 15px 24px 20px; }
        .pm-home-hero-photo-frame {
          position: relative;
          min-height: 440px;
          overflow: hidden;
          border: 1px solid rgb(255 255 255 / 28%);
          border-radius: 34px;
          background: rgb(255 255 255 / 8%);
          box-shadow: 0 35px 90px rgb(0 0 0 / 34%), inset 0 1px 0 rgb(255 255 255 / 28%);
          transform: rotate(1.1deg);
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
        }
        .pm-home-hero-photo-topline { position: absolute; z-index: 2; top: 18px; left: 18px; display: inline-flex; align-items: center; gap: 10px; padding: 9px 13px; border: 1px solid rgb(255 255 255 / 23%); border-radius: 999px; color: #fff; background: rgb(19 34 24 / 42%); font-size: 9px; font-weight: 800; letter-spacing: .17em; -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); }
        .pm-home-hero-live-dot { width: 6px; height: 6px; flex-basis: 6px; }
        .pm-home-hero-photo { display: block; width: 100%; height: 440px; max-width: none; object-fit: cover; object-position: center; }
        .pm-home-hero-photo-gradient { position: absolute; inset: 30% 0 0; background: linear-gradient(180deg, transparent 0%, rgb(9 20 13 / 78%) 100%); }
        .pm-home-hero-photo-caption { position: absolute; right: 18px; bottom: 18px; left: 18px; display: flex; align-items: center; gap: 13px; padding: 15px 17px; border: 1px solid rgb(255 255 255 / 22%); border-radius: 19px; color: #fff; background: rgb(245 248 240 / 13%); box-shadow: 0 10px 30px rgb(0 0 0 / 16%), inset 0 1px 0 rgb(255 255 255 / 18%); -webkit-backdrop-filter: blur(22px); backdrop-filter: blur(22px); }
        .pm-home-hero-caption-icon { display: grid; width: 42px; height: 42px; flex: 0 0 42px; place-items: center; border: 1px solid rgb(255 255 255 / 18%); border-radius: 14px; background: rgb(255 255 255 / 13%); font-size: 19px; }
        .pm-home-hero-photo-caption strong,
        .pm-home-hero-photo-caption small,
        .pm-home-hero-float-card strong,
        .pm-home-hero-float-card small { display: block; }
        .pm-home-hero-photo-caption strong { font-size: 13px; font-weight: 800; }
        .pm-home-hero-photo-caption small { margin-top: 4px; color: rgb(255 255 255 / 74%); font-size: 10px; }

        .pm-home-hero-float-card { position: absolute; z-index: 3; display: flex; align-items: center; gap: 11px; padding: 12px 15px; border: 1px solid rgb(255 255 255 / 22%); border-radius: 18px; color: #f7faf4; background: linear-gradient(135deg, rgb(244 248 239 / 17%), rgb(244 248 239 / 8%)); box-shadow: 0 15px 38px rgb(0 0 0 / 22%), inset 0 1px 0 rgb(255 255 255 / 22%); -webkit-backdrop-filter: blur(24px) saturate(145%); backdrop-filter: blur(24px) saturate(145%); }
        .pm-home-hero-float-top {
          top: 0;
          right: -3px;
          transform-origin: 85% 50%;
          animation: pm-home-float-top 3.6s cubic-bezier(.45, 0, .55, 1) infinite alternate;
          will-change: transform;
        }
        .pm-home-hero-float-bottom {
          bottom: 0;
          left: -5px;
          transform-origin: 15% 50%;
          animation: pm-home-float-bottom 4s cubic-bezier(.45, 0, .55, 1) infinite alternate;
          will-change: transform;
        }

        @keyframes pm-home-float-top {
          0% { transform: translate3d(0, -3px, 0) rotate(-.6deg); }
          50% { transform: translate3d(4px, 2px, 0) rotate(.25deg); }
          100% { transform: translate3d(7px, 9px, 0) rotate(.7deg); }
        }
        @keyframes pm-home-float-bottom {
          0% { transform: translate3d(0, 5px, 0) rotate(.55deg); }
          50% { transform: translate3d(-3px, 0, 0) rotate(-.2deg); }
          100% { transform: translate3d(-6px, -9px, 0) rotate(-.65deg); }
        }
        .pm-home-hero-float-icon,
        .pm-home-hero-paw-mark { display: grid; width: 37px; height: 37px; flex: 0 0 37px; place-items: center; border: 1px solid rgb(255 255 255 / 16%); border-radius: 13px; background: rgb(255 255 255 / 12%); color: #d9e8cf; font-size: 20px; }
        .pm-home-hero-paw-mark { font-size: 17px; }
        .pm-home-hero-float-card strong { font-size: 11px; font-weight: 800; }
        .pm-home-hero-float-card small { margin-top: 4px; color: rgb(241 246 236 / 69%); font-size: 9px; }
        .pm-home-hero-bottom-glow { position: absolute; right: 12%; bottom: -95px; left: 12%; height: 150px; border-radius: 50%; background: rgb(149 180 135 / 12%); filter: blur(60px); pointer-events: none; }

        .pm-home-hero-swiper .swiper-button-next,
        .pm-home-hero-swiper .swiper-button-prev { width: 43px; height: 43px; border: 1px solid rgb(255 255 255 / 22%); border-radius: 50%; color: #f5f7f0; background: rgb(255 255 255 / 10%); box-shadow: 0 8px 25px rgb(0 0 0 / 17%), inset 0 1px 0 rgb(255 255 255 / 16%); -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); transition: background .25s ease, transform .25s ease; }
        .pm-home-hero-swiper .swiper-button-next:hover,
        .pm-home-hero-swiper .swiper-button-prev:hover { transform: scale(1.07); background: rgb(255 255 255 / 19%); }
        .pm-home-hero-swiper .swiper-button-next::after,
        .pm-home-hero-swiper .swiper-button-prev::after { font-size: 13px; font-weight: 900; }
        .pm-home-hero-swiper .swiper-pagination { bottom: 27px !important; }
        .pm-home-hero-swiper .swiper-pagination-bullet { width: 8px; height: 8px; background: #f5f3eb; opacity: .45; transition: width .25s ease, opacity .25s ease; }
        .pm-home-hero-swiper .swiper-pagination-bullet-active { width: 26px; border-radius: 20px; background: #c7d5bd; opacity: 1; }

        @media (max-width: 980px) {
          .pm-home-hero-slide { min-height: 700px; padding: 76px 55px 88px; }
          .pm-home-hero-inner { grid-template-columns: minmax(0, 1fr) minmax(300px, .85fr); gap: 30px; }
          .pm-home-hero-photo-frame, .pm-home-hero-photo { min-height: 390px; height: 390px; }
          .pm-home-hero-float-top { right: -7px; }
        }

        @media (max-width: 760px) {
          .pm-home-hero-slide { min-height: 0; padding: 66px 25px 86px; }
          .pm-home-hero-inner { grid-template-columns: 1fr; gap: 36px; max-width: 620px; }
          .pm-home-hero-copy { max-width: 100%; text-align: center; }
          .pm-home-hero-eyebrow { justify-content: center; font-size: 9px; }
          .pm-home-hero-kicker { margin-top: 22px; font-size: 10px; }
          .pm-home-hero-copy h1 { margin-inline: auto; font-size: clamp(2.55rem, 10vw, 4rem); }
          .pm-home-hero-description { margin-inline: auto; font-size: .94rem; line-height: 1.75; }
          .pm-home-hero-actions, .pm-home-hero-trust-row { justify-content: center; }
          .pm-home-hero-trust-row { gap: 9px 15px; margin-top: 27px; font-size: 10px; }
          .pm-home-hero-visual-wrap { width: min(100%, 490px); justify-self: center; padding: 14px 11px 18px; }
          .pm-home-hero-photo-frame, .pm-home-hero-photo { min-height: 330px; height: 330px; }
          .pm-home-hero-photo-frame { border-radius: 27px; }
          .pm-home-hero-float-top { top: -3px; right: -4px; }
          .pm-home-hero-float-bottom { bottom: -2px; left: -4px; }
          .pm-home-hero-float-card { padding: 10px 12px; }
          .pm-home-hero-float-card strong { font-size: 10px; }
          .pm-home-hero-float-card small { font-size: 8px; }
          .pm-home-hero-swiper .swiper-button-next,
          .pm-home-hero-swiper .swiper-button-prev { display: none; }
        }

        @media (max-width: 420px) {
          .pm-home-hero-slide { padding-inline: 18px; }
          .pm-home-hero-copy h1 { font-size: 2.45rem; }
          .pm-home-hero-primary, .pm-home-hero-secondary { width: 100%; min-height: 49px; }
          .pm-home-hero-actions { width: 100%; gap: 10px; }
          .pm-home-hero-trust-row { gap: 8px 11px; font-size: 9px; }
          .pm-home-hero-photo-frame, .pm-home-hero-photo { min-height: 285px; height: 285px; }
          .pm-home-hero-float-card { gap: 8px; padding: 8px 10px; }
          .pm-home-hero-float-icon, .pm-home-hero-paw-mark { width: 31px; height: 31px; flex-basis: 31px; font-size: 17px; }
          .pm-home-hero-photo-caption { right: 11px; bottom: 11px; left: 11px; padding: 11px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pm-home-hero-float-top,
          .pm-home-hero-float-bottom {
            animation: none !important;
            transform: none !important;
          }
          .pm-home-hero-primary, .pm-home-hero-secondary, .pm-home-hero-swiper .swiper-button-next, .pm-home-hero-swiper .swiper-button-prev { transition: none !important; }
        }
      `}</style>
    </section>
  );
};

export default Slider;
