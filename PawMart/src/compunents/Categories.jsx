import React from 'react';
import { FaDog, FaCat, FaCarrot, FaPaw } from 'react-icons/fa';

const categoriesData = [
  {
    icon: FaDog,
    title: 'Dogs',
    subtitle: 'Everything for your best friend',
    accent: '#8FE4B8',
    glow: 'rgba(56, 218, 133, 0.31)',
    number: '01',
  },
  {
    icon: FaCat,
    title: 'Cats',
    subtitle: 'Thoughtful care for curious cats',
    accent: '#C6E7A7',
    glow: 'rgba(151, 211, 102, 0.30)',
    number: '02',
  },
  {
    icon: FaCarrot,
    title: 'Food',
    subtitle: 'Good nutrition, happier companions',
    accent: '#F2CC78',
    glow: 'rgba(236, 183, 75, 0.32)',
    number: '03',
  },
  {
    icon: FaPaw,
    title: 'Accessories',
    subtitle: 'Little essentials for everyday joy',
    accent: '#A8DDC3',
    glow: 'rgba(91, 195, 145, 0.30)',
    number: '04',
  },
];

const Categories = () => {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24">
      {/* Soft ambient lighting behind the glass tiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-12 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'rgba(54, 171, 113, 0.12)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full blur-3xl"
        style={{ background: 'rgba(91, 195, 145, 0.13)' }}
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-100/90 shadow-lg shadow-emerald-950/10 backdrop-blur-xl"
            style={{ WebkitBackdropFilter: 'blur(16px)' }}
          >
            <FaPaw className="text-emerald-300" />
            Find their favourites
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Explore by <span className="bg-gradient-to-r from-emerald-200 via-green-200 to-emerald-300 bg-clip-text text-transparent">Category</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Discover thoughtful essentials for every kind of companion, all in one place.
          </p>
          <div className="mx-auto mt-6 flex w-28 items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-300/70" />
            <FaPaw className="text-xs text-emerald-300" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-300/70" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {categoriesData.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article
                key={category.title}
                className="group relative isolate min-h-[230px] overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.055] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.18)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.085] hover:shadow-[0_24px_65px_rgba(0,0,0,0.28)] sm:p-7"
                style={{
                  WebkitBackdropFilter: 'blur(24px) saturate(155%)',
                  borderColor: `${category.accent}70`,
                  background: `linear-gradient(145deg, ${category.glow.replace('0.31', '0.16').replace('0.30', '0.16').replace('0.32', '0.17')}, rgba(255,255,255,0.045) 52%, rgba(255,255,255,0.025))`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.15), 0 18px 55px rgba(0,0,0,0.18), 0 0 40px ${category.glow}`,
                }}
              >
                {/* Accent glow and decorative watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full opacity-80 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: category.glow }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -right-5 text-[118px] opacity-[0.045] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-12"
                  style={{ color: category.accent }}
                >
                  <CategoryIcon />
                </div>

                <div className="relative flex items-start justify-between">
                  <div
                    className="flex h-[68px] w-[68px] items-center justify-center rounded-[22px] border text-[27px] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_28px_rgba(0,0,0,0.20)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      color: category.accent,
                      borderColor: `${category.accent}55`,
                      background: `linear-gradient(145deg, ${category.glow}, rgba(255,255,255,0.045))`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.20), 0 0 28px ${category.glow}`,
                    }}
                  >
                    <CategoryIcon />
                  </div>
                  <span className="rounded-full border border-white/15 bg-black/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white/55 backdrop-blur-lg">
                    {category.number}
                  </span>
                </div>

                <div className="relative mt-8">
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-[22px]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    {category.subtitle}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-6 right-6 h-px opacity-50 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, transparent, ${category.accent}, transparent)` }}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
