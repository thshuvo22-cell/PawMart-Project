import React from 'react';
import {
  FaCheckCircle,
  FaEnvelopeOpenText,
  FaPaw,
  FaPaperPlane,
  FaShieldAlt,
} from 'react-icons/fa';

const Newsletter = () => {
  return (
    <section className="relative isolate overflow-hidden px-4 py-16 sm:py-20 lg:py-24">
      {/* Soft forest-green ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_45%,rgba(74,133,91,0.16),transparent_38%),radial-gradient(ellipse_at_85%_20%,rgba(157,190,145,0.14),transparent_34%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-8 -z-10 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl">
        <div className="pm-glass relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#193b2b]/95 via-[#142e23]/90 to-[#10251d]/95 px-6 py-10 shadow-[0_28px_90px_rgba(0,0,0,0.28)] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          {/* Glass highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10 bg-white/[0.035] blur-[1px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-emerald-200/10 bg-emerald-300/[0.06] blur-[1px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-100/70 to-transparent"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(330px,0.9fr)] lg:gap-14">
            <div className="text-center lg:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/25 bg-emerald-200/[0.09] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                <FaPaw className="text-emerald-300" />
                <span>Stay in the PawMart family</span>
              </div>

              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:mx-0 lg:text-5xl">
                Good things for
                <span className="block bg-gradient-to-r from-emerald-200 via-lime-100 to-emerald-300 bg-clip-text text-transparent">
                  happier pet days.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-emerald-50/75 sm:text-base lg:mx-0">
                Get thoughtful pet-care tips, helpful guides, product updates,
                and PawMart news delivered straight to your inbox.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3 text-xs text-emerald-50/80 lg:justify-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 backdrop-blur-lg">
                  <FaCheckCircle className="text-emerald-300" /> Useful pet-care tips
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 backdrop-blur-lg">
                  <FaShieldAlt className="text-emerald-300" /> No spam, ever
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-3 rounded-[1.8rem] bg-gradient-to-br from-emerald-300/15 via-transparent to-lime-200/10 blur-xl" />
              <div className="relative rounded-[1.6rem] border border-white/15 bg-white/[0.085] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:p-7">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/25 bg-emerald-300/15 text-xl text-emerald-100 shadow-[0_8px_24px_rgba(16,185,129,0.12)]">
                    <FaEnvelopeOpenText />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      Join our newsletter
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-emerald-50/65 sm:text-sm">
                      A little more care in every email.
                    </p>
                  </div>
                </div>

                <form className="space-y-3">
                  <label htmlFor="pawmart-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="pawmart-newsletter-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                    className="min-h-14 w-full rounded-2xl border border-white/15 bg-[#0c2119]/65 px-5 text-sm text-white outline-none backdrop-blur-xl transition placeholder:text-emerald-50/40 hover:border-emerald-200/35 focus:border-emerald-200/70 focus:ring-4 focus:ring-emerald-300/10"
                  />
                  <button
                    type="submit"
                    className="group flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-emerald-100/30 bg-gradient-to-r from-emerald-200 via-lime-100 to-emerald-200 px-6 text-sm font-bold text-[#10271c] shadow-[0_10px_28px_rgba(110,231,183,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_34px_rgba(110,231,183,0.3)] focus:outline-none focus:ring-4 focus:ring-emerald-200/25"
                  >
                    <span>Subscribe to updates</span>
                    <FaPaperPlane className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </button>
                </form>

                <p className="mt-5 flex items-start justify-center gap-2 text-center text-[11px] leading-5 text-emerald-50/55 sm:text-xs">
                  <FaShieldAlt className="mt-0.5 shrink-0 text-emerald-200/70" />
                  We respect your privacy. You can unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-6 hidden rotate-12 text-6xl text-white/[0.045] sm:block lg:bottom-8 lg:right-10 lg:text-7xl"
          >
            <FaPaw />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
