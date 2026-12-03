import React from 'react';
import { FaUsers, FaPaw, FaStar, FaMapMarkedAlt } from 'react-icons/fa';

const highlightsData = [
  {
    icon: <FaUsers />,
    value: '10K+',
    label: 'Happy Customers',
    desc: 'Thousands of pet lovers trust PawMart for daily pet care needs.',
    accent: '#A2EBC2',
    glow: 'rgba(65, 220, 139, 0.30)',
    number: '01',
  },
  {
    icon: <FaPaw />,
    value: '500+',
    label: 'Pet Services',
    desc: 'Wide range of grooming, food, accessories & health services.',
    accent: '#C8E6A8',
    glow: 'rgba(160, 216, 105, 0.29)',
    number: '02',
  },
  {
    icon: <FaStar />,
    value: '4.9',
    label: 'Average Rating',
    desc: 'Top-rated services reviewed by real customers.',
    accent: '#F3D07E',
    glow: 'rgba(239, 188, 76, 0.32)',
    number: '03',
  },
  {
    icon: <FaMapMarkedAlt />,
    value: '20+',
    label: 'Cities',
    desc: 'Serving major cities across Bangladesh with fast delivery.',
    accent: '#A9DEC7',
    glow: 'rgba(103, 205, 158, 0.29)',
    number: '04',
  },
];

const Highlights = () => {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Forest atmosphere keeps the statistics section aligned with PawMart's glass identity. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(ellipse at 8% 22%, rgba(55, 133, 88, 0.22), transparent 38%), radial-gradient(ellipse at 92% 78%, rgba(49, 113, 91, 0.20), transparent 36%), linear-gradient(135deg, #101a15 0%, #17271e 52%, #101a15 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 -z-10 h-80 w-80 rounded-full bg-emerald-400/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 -z-10 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]"
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-100/90 shadow-[0_8px_30px_rgba(0,0,0,0.16)] backdrop-blur-xl">
            <FaPaw className="text-emerald-300" aria-hidden="true" />
            PawMart at a glance
          </div>

          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Platform{' '}
            <span className="bg-gradient-to-r from-emerald-200 via-green-200 to-emerald-300 bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-50/65 sm:text-base">
            A snapshot of the pet-loving community and care network around PawMart.
          </p>
          <div className="mx-auto mt-6 flex w-28 items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-300/70" />
            <FaPaw className="text-sm text-emerald-300" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-300/70" />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {highlightsData.map((item) => (
            <article
              key={item.number}
              className="group relative isolate flex min-h-[285px] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.055] p-6 shadow-[0_20px_55px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.085] hover:shadow-[0_28px_70px_rgba(0,0,0,0.3)] sm:p-7"
              style={{
                WebkitBackdropFilter: 'blur(24px) saturate(155%)',
                borderColor: `${item.accent}70`,
                background: `linear-gradient(145deg, ${item.glow.replace('0.30', '0.16').replace('0.29', '0.16').replace('0.32', '0.17')}, rgba(255,255,255,0.045) 54%, rgba(255,255,255,0.025))`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.16), 0 20px 55px rgba(0,0,0,0.20), 0 0 42px ${item.glow}`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-14 z-0 h-44 w-44 rounded-full opacity-85 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: item.glow }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -right-5 -z-10 text-[125px] opacity-[0.045] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-12"
                style={{ color: item.accent }}
              >
                {item.icon}
              </div>

              <div className="relative z-10 mb-7 flex items-start justify-between">
                <div
                  className="flex h-[66px] w-[66px] items-center justify-center rounded-[22px] border text-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_rgba(0,0,0,0.18)] transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  style={{
                    color: item.accent,
                    borderColor: `${item.accent}55`,
                    background: `linear-gradient(145deg, ${item.glow}, rgba(255,255,255,0.045))`,
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.20), 0 0 28px ${item.glow}`,
                  }}
                >
                  {item.icon}
                </div>
                <span className="rounded-full border border-white/15 bg-black/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-white/55 backdrop-blur-lg">
                  {item.number} <span className="text-white/25">/ 04</span>
                </span>
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span
                    className="text-[34px] font-bold leading-none tracking-tight sm:text-[38px]"
                    style={{ color: item.accent, textShadow: `0 0 24px ${item.glow}` }}
                  >
                    {item.value}
                  </span>
                  {item.value === '4.9' && (
                    <span className="text-xs font-semibold tracking-wide" style={{ color: '#FFD56B', textShadow: '0 0 12px rgba(255, 197, 74, 0.62)' }}>★</span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-7 text-emerald-50/65">
                  {item.desc}
                </p>
              </div>

              <div className="relative z-10 mt-auto pt-7">
                <div
                  className="h-px w-full opacity-65 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.accent}88, transparent)` }}
                />
                <div className="mt-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.accent }} />
                  PawMart community
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
