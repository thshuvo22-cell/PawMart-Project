import React from 'react';
import { FaStar, FaQuoteLeft, FaPaw } from 'react-icons/fa';

// Keep the original testimonial content and ratings unchanged.
const testimonials = [
  {
    name: 'Rafi Ahmed',
    role: 'Dog Owner',
    image: 'https://i.pravatar.cc/150?img=12',
    review: 'PawMart made pet care super easy. Fast delivery & great quality!',
    rating: 5,
    accent: '#9BE7BD',
    glow: 'rgba(72, 218, 139, 0.20)',
  },
  {
    name: 'Nusrat Jahan',
    role: 'Cat Lover',
    image: 'https://i.pravatar.cc/150?img=32',
    review: 'Everything I need for my cat in one place. Love PawMart!',
    rating: 5,
    accent: '#C5E5A8',
    glow: 'rgba(153, 211, 104, 0.19)',
  },
  {
    name: 'Tanvir Hasan',
    role: 'Pet Grooming Client',
    image: 'https://i.pravatar.cc/150?img=45',
    review: 'Professional grooming service. My pet looks amazing!',
    rating: 4,
    accent: '#F2D087',
    glow: 'rgba(236, 188, 83, 0.21)',
  },
  {
    name: 'Sadia Islam',
    role: 'Bird Owner',
    image: 'https://i.pravatar.cc/150?img=47',
    review: 'Great collection of pet accessories. Highly satisfied.',
    rating: 5,
    accent: '#A6DCC5',
    glow: 'rgba(91, 195, 145, 0.19)',
  },
  {
    name: 'Imran Hossain',
    role: 'Veterinary Client',
    image: 'https://i.pravatar.cc/150?img=52',
    review: 'Trusted platform for pet care services in Bangladesh.',
    rating: 4,
    accent: '#CDE4A9',
    glow: 'rgba(172, 207, 112, 0.19)',
  },
  {
    name: 'Mehedi Hasan',
    role: 'Pet Food Buyer',
    image: 'https://i.pravatar.cc/150?img=61',
    review: 'Fresh products and quick delivery every time.',
    rating: 5,
    accent: '#EFD18A',
    glow: 'rgba(231, 187, 91, 0.20)',
  },
];

const Testimonials = () => {
  return (
    <section className="pm-testimonials-section relative isolate overflow-hidden py-20 md:py-24">
      {/* Soft ambient lighting keeps the section consistent with PawMart's glass theme. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-400/10 blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.055] blur-[100px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <div className="pm-glass mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-base-content)]/80">
            <FaPaw className="text-emerald-400" />
            Real stories, happy companions
          </div>

          <h2 className="text-balance text-3xl font-bold tracking-tight text-[var(--color-base-content)] sm:text-4xl md:text-5xl">
            Trusted by <span className="bg-gradient-to-r from-emerald-300 via-green-200 to-emerald-300 bg-clip-text text-transparent">Pet Lovers</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--color-base-content)]/65 sm:text-base">
            Hear from the people who make PawMart part of their pets’ everyday care.
          </p>
          <div className="mx-auto mt-6 flex w-28 items-center justify-center gap-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-400/70" />
            <FaPaw className="text-sm text-emerald-400" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-400/70" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className="pm-glass-card pm-testimonial-card group flex h-full min-h-[260px] flex-col rounded-[26px] p-6 md:p-7"
              style={{
                transitionDelay: `${index * 35}ms`,
                '--testimonial-accent': item.accent,
                '--testimonial-glow': item.glow,
              }}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/10 bg-white/[0.025] transition-transform duration-500 group-hover:scale-125" />

              <div className="relative flex items-start justify-between gap-4">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border text-lg"
                  style={{
                    color: item.accent,
                    borderColor: `${item.accent}55`,
                    background: `linear-gradient(145deg, ${item.glow}, rgba(255,255,255,0.035))`,
                    boxShadow: `0 0 24px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
                  }}
                >
                  <FaQuoteLeft />
                </div>
                <div
                  className="flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-extrabold"
                  style={{
                    color: '#FFD36C',
                    borderColor: 'rgba(255, 207, 92, 0.48)',
                    background: 'linear-gradient(135deg, rgba(255, 211, 108, 0.18), rgba(166, 119, 37, 0.10))',
                    boxShadow: '0 0 22px rgba(255, 195, 65, 0.22), inset 0 1px 0 rgba(255, 243, 196, 0.22)',
                    textShadow: '0 0 10px rgba(255, 201, 75, 0.48)',
                  }}
                >
                  <FaStar />
                  <span>{item.rating}.0</span>
                </div>
              </div>

              <p className="relative mt-6 flex-1 text-sm leading-7 text-[var(--color-base-content)]/80 md:text-[15px]">
                “{item.review}”
              </p>

              <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[var(--color-base-content)]/15 to-transparent" />

              <div className="relative flex items-center gap-3">
                <div className="rounded-full bg-gradient-to-br from-emerald-300 via-green-300 to-emerald-200 p-[2px] shadow-[0_0_22px_rgba(52,211,153,0.18)]">
                  <img
                    src={item.image}
                    alt={`${item.name} profile`}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 rounded-full border-2 border-[var(--color-base-100)] object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[var(--color-base-content)] md:text-base">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[var(--color-base-content)]/55">
                    {item.role}
                  </p>
                </div>
                <div
                  className="flex shrink-0 items-center gap-0.5 text-[11px]"
                  style={{ color: '#FFD36C', filter: 'drop-shadow(0 0 5px rgba(255, 194, 62, 0.60))' }}
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }, (_, starIndex) => (
                    <FaStar key={`${item.name}-star-${starIndex}`} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
