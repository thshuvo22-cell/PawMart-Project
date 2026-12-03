import React from 'react';
import { FaShippingFast, FaHeart, FaShieldAlt, FaPaw } from 'react-icons/fa';
import MyContainer from './MyContainer';

const features = [
  {
    icon: <FaShippingFast />,
    title: 'Fast Delivery',
    desc: 'Get your pet products delivered fast and safely.',
    number: '01',
    accent: 'text-emerald-200',
    dot: 'bg-emerald-200',
    iconSurface: 'from-emerald-300/25 to-teal-400/10',
    glow: 'bg-emerald-400/15',
    borderHover: 'hover:border-emerald-200/35',
  },
  {
    icon: <FaHeart />,
    title: 'Quality Products',
    desc: 'We ensure all products are safe and high-quality.',
    number: '02',
    accent: 'text-rose-200',
    dot: 'bg-rose-200',
    iconSurface: 'from-rose-300/25 to-pink-400/10',
    glow: 'bg-rose-400/15',
    borderHover: 'hover:border-rose-200/35',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Secure Payments',
    desc: 'Shop securely with trusted payment options.',
    number: '03',
    accent: 'text-sky-200',
    dot: 'bg-sky-200',
    iconSurface: 'from-sky-300/25 to-cyan-400/10',
    glow: 'bg-sky-400/15',
    borderHover: 'hover:border-sky-200/35',
  },
];

const Features = () => {
  return (
    <section className="pm-features-section relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Soft forest lighting keeps the section visually connected to PawMart's glass theme. */}
      <div
        aria-hidden="true"
        className="pm-features-backdrop pointer-events-none absolute inset-0 -z-20"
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
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-teal-400/10 blur-[110px]"
      />

      <MyContainer className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-100/90 shadow-[0_8px_30px_rgba(0,0,0,0.16)] backdrop-blur-xl">
            <FaPaw className="text-emerald-300" />
            Made for pet parents
          </div>

          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our <span className="bg-gradient-to-r from-emerald-200 via-green-300 to-teal-200 bg-clip-text text-transparent">Features</span>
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
              className={`group relative isolate flex min-h-[270px] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.055] p-6 shadow-[0_20px_55px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.085] hover:shadow-[0_28px_70px_rgba(0,0,0,0.3)] sm:p-7 ${feature.borderHover}`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${feature.glow} opacity-70`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />

              <div className="mb-8 flex items-start justify-between">
                <div className={`flex h-[68px] w-[68px] items-center justify-center rounded-[22px] border border-white/15 bg-gradient-to-br ${feature.iconSurface} text-[28px] ${feature.accent} shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_30px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3`}>
                  {feature.icon}
                </div>
                <span className="rounded-full border border-white/15 bg-black/10 px-3 py-1.5 font-mono text-xs tracking-wider text-white/55 backdrop-blur-lg">
                  {feature.number} <span className="text-white/25">/ 03</span>
                </span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-white sm:text-[22px]">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-emerald-50/65 sm:text-[15px]">
                {feature.desc}
              </p>

              <div className="mt-auto pt-7">
                <div className="h-px w-full bg-gradient-to-r from-white/20 via-white/8 to-transparent" />
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-100/55">
                  <span className={`h-1.5 w-1.5 rounded-full ${feature.dot}`} />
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
