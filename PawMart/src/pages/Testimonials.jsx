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
  },
  {
    name: 'Nusrat Jahan',
    role: 'Cat Lover',
    image: 'https://i.pravatar.cc/150?img=32',
    review: 'Everything I need for my cat in one place. Love PawMart!',
    rating: 5,
  },
  {
    name: 'Tanvir Hasan',
    role: 'Pet Grooming Client',
    image: 'https://i.pravatar.cc/150?img=45',
    review: 'Professional grooming service. My pet looks amazing!',
    rating: 4,
  },
  {
    name: 'Sadia Islam',
    role: 'Bird Owner',
    image: 'https://i.pravatar.cc/150?img=47',
    review: 'Great collection of pet accessories. Highly satisfied.',
    rating: 5,
  },
  {
    name: 'Imran Hossain',
    role: 'Veterinary Client',
    image: 'https://i.pravatar.cc/150?img=52',
    review: 'Trusted platform for pet care services in Bangladesh.',
    rating: 4,
  },
  {
    name: 'Mehedi Hasan',
    role: 'Pet Food Buyer',
    image: 'https://i.pravatar.cc/150?img=61',
    review: 'Fresh products and quick delivery every time.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="relative isolate overflow-hidden py-20 md:py-24">
      {/* Soft ambient lighting keeps the section consistent with PawMart's glass theme. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-400/10 blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/[0.06] blur-[100px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <div className="pm-glass mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-base-content)]/80">
            <FaPaw className="text-emerald-400" />
            Real stories, happy companions
          </div>

          <h2 className="text-balance text-3xl font-bold tracking-tight text-[var(--color-base-content)] sm:text-4xl md:text-5xl">
            Trusted by <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-lime-300 bg-clip-text text-transparent">Pet Lovers</span>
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
              className="pm-glass-card group flex h-full min-h-[260px] flex-col rounded-[26px] p-6 md:p-7"
              style={{ transitionDelay: `${index * 35}ms` }}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/10 bg-white/[0.025] transition-transform duration-500 group-hover:scale-125" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-400/10 text-lg text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.10)]">
                  <FaQuoteLeft />
                </div>
                <div className="flex items-center gap-1 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
                  <FaStar />
                  <span>{item.rating}.0</span>
                </div>
              </div>

              <p className="relative mt-6 flex-1 text-sm leading-7 text-[var(--color-base-content)]/80 md:text-[15px]">
                “{item.review}”
              </p>

              <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[var(--color-base-content)]/15 to-transparent" />

              <div className="relative flex items-center gap-3">
                <div className="rounded-full bg-gradient-to-br from-emerald-300 via-teal-400 to-lime-300 p-[2px] shadow-[0_0_22px_rgba(52,211,153,0.18)]">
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
                <div className="flex shrink-0 items-center gap-0.5 text-[10px] text-amber-300" aria-label={`${item.rating} out of 5 stars`}>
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
