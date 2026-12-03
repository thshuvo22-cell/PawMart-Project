import React from 'react';
import { FaShippingFast, FaHeart, FaShieldAlt, FaPaw } from 'react-icons/fa';
import MyContainer from './MyContainer';

const features = [
  {
    icon: <FaShippingFast />,
    title: 'Fast Delivery',
    desc: 'Get your pet products delivered fast and safely.',
    number: '01',
    accent: '#91E7B8',
    glow: 'rgba(67, 220, 139, 0.30)',
    tint: 'rgba(67, 220, 139, 0.13)',
  },
  {
    icon: <FaHeart />,
    title: 'Quality Products',
    desc: 'We ensure all products are safe and high-quality.',
    number: '02',
    accent: '#C7E6A7',
    glow: 'rgba(164, 218, 112, 0.30)',
    tint: 'rgba(164, 218, 112, 0.13)',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Secure Payments',
    desc: 'Shop securely with trusted payment options.',
    number: '03',
    accent: '#F1D087',
    glow: 'rgba(236, 190, 91, 0.31)',
    tint: 'rgba(236, 190, 91, 0.13)',
  },
];

const Features = () => {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(ellipse at 12% 18%, rgba(54, 112, 76, 0.24), transparent 38%), radial-gradient(ellipse at 88% 82%, rgba(38, 104, 79, 0.2), transparent 36%), linear-gradient(135deg, #101a15 0%, #17251d 52%, #101b16 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-emerald-400/10 blur-[110px]"
      />

      <MyContainer className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-100/90 shadow-[0_8px_30px_rgba(0,0,0,0.16)] backdrop-blur-xl">
            <FaPaw className="text-emerald-300" />
            Made for pet parents
          </div>

          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our <span className="bg-gradient-to-r from-emerald-200 via-green-300 to-emerald-300 bg-clip-text text-transparent">Features</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-50/65 sm:text-base">
            Thoughtful details for a smoother, safer, and more reassuring pet-care shopping experience.
          </p>
          <div className="mx-auto mt-6 flex w-28 items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-300/70" />
            <FaPaw className="text-sm text-emerald-300" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-300/70" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 xl:gap-7">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="pm-feature-glow-card group relative isolate flex min-h-[270px] flex-col overflow-hidden rounded-[28px] border bg-white/[0.055] p-6 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 sm:p-7"
              style={{
                '--feature-accent': feature.accent,
                '--feature-glow': feature.glow,
                borderColor: `${feature.accent}66`,
                background: `linear-gradient(145deg, ${feature.tint}, rgba(255,255,255,0.045) 48%, rgba(255,255,255,0.025))`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.17), 0 20px 55px rgba(0,0,0,0.20), 0 0 34px ${feature.glow}`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 z-0 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500 group-hover:scale-110 group-hover:opacity-100"
                style={{ background: feature.glow, opacity: 0.95 }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}B8, transparent)` }}
              />
              <div className="relative z-10 mb-8 flex items-start justify-between">
                <div
                  className="flex h-[68px] w-[68px] items-center justify-center rounded-[22px] border text-[28px] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_30px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  style={{
                    color: feature.accent,
                    borderColor: `${feature.accent}88`,
                    background: `linear-gradient(145deg, ${feature.tint}, rgba(255,255,255,0.055))`,
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.22), 0 0 30px ${feature.glow}`,
                    filter: `drop-shadow(0 0 8px ${feature.glow})`,
                  }}
                >
                  {feature.icon}
                </div>
                <span className="rounded-full border border-white/15 bg-black/10 px-3 py-1.5 font-mono text-xs tracking-wider text-white/65 backdrop-blur-lg">
                  {feature.number} <span className="text-white/35">/ 03</span>
                </span>
              </div>

              <h3 className="relative z-10 text-xl font-semibold tracking-tight text-white sm:text-[22px]">
                {feature.title}
              </h3>
              <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 text-emerald-50/70 sm:text-[15px]">
                {feature.desc}
              </p>

              <div className="relative z-10 mt-auto pt-7">
                <div
                  className="h-px w-full"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}88, transparent)` }}
                />
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold"
                  style={{ color: `${feature.accent}CC` }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: feature.accent, boxShadow: `0 0 12px ${feature.glow}` }} />
                  A PawMart promise
                </div>
              </div>
            </article>
          ))}
        </div>
      </MyContainer>
    </section>
  );
};

export default Features;
