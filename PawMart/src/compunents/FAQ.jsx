import React, { useState } from 'react';
import { FaChevronDown, FaPaw, FaRegQuestionCircle } from 'react-icons/fa';

// Original FAQ content is intentionally preserved.
const faqData = [
  {
    question: 'How do I book a pet care service?',
    answer:
      'You can easily book a service by browsing our services, selecting your preferred option, and clicking on the booking button.',
  },
  {
    question: 'Is PawMart available outside Dhaka?',
    answer:
      'Yes! PawMart currently operates in multiple cities including Chattogram, Sylhet, Rajshahi, and more.',
  },
  {
    question: 'Are your pet products safe and authentic?',
    answer:
      'Absolutely. All products listed on PawMart are verified, high-quality, and safe for pets.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept secure online payments including cards, mobile banking, and cash on delivery in select areas.',
  },
  {
    question: 'Can I cancel or reschedule a service?',
    answer:
      'Yes, services can be canceled or rescheduled from your dashboard before the service time.',
  },
  {
    question: 'How can I contact customer support?',
    answer:
      'You can reach our support team via live chat or the contact page. We are always happy to help!',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Ambient forest lighting and subtle glass decoration. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-8 h-80 w-80 rounded-full bg-emerald-500/[0.13] blur-[100px]" />
        <div className="absolute -right-36 bottom-0 h-96 w-96 rounded-full bg-lime-300/[0.09] blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/[0.055] blur-[100px]" />
        <FaPaw className="absolute left-[7%] top-[23%] rotate-[-22deg] text-7xl text-emerald-100/[0.035] sm:text-8xl" />
        <FaPaw className="absolute bottom-[14%] right-[8%] rotate-[18deg] text-8xl text-emerald-100/[0.035]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-11 max-w-3xl text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-emerald-200/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-100/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-xl">
            <FaRegQuestionCircle className="text-emerald-300" />
            <span>Here to make things easier</span>
          </div>

          <h2
            id="faq-heading"
            className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-emerald-200 via-green-200 to-emerald-300 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-emerald-50/65 sm:text-base">
            A few helpful answers about booking, products, payments, and getting support from PawMart.
          </p>
          <div className="mx-auto mt-6 flex w-28 items-center justify-center gap-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-300/70" />
            <FaPaw className="text-sm text-emerald-300" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-300/70" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `pawmart-faq-answer-${index}`;

            return (
              <article
                key={item.question}
                className={`group relative overflow-hidden rounded-[22px] border backdrop-blur-2xl transition-all duration-300 ${
                  isOpen
                    ? 'border-emerald-300/35 bg-[#153629]/85 shadow-[0_18px_48px_rgba(0,0,0,0.24),0_0_26px_rgba(52,211,153,0.08)]'
                    : 'border-white/[0.12] bg-white/[0.055] shadow-[0_12px_34px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:border-emerald-200/25 hover:bg-white/[0.075]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFAQ(index)}
                  className="flex min-h-[82px] w-full items-center gap-4 px-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-300/80 sm:px-5"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold tracking-wide transition-all duration-300 ${
                      isOpen
                        ? 'border-emerald-200/40 bg-emerald-300/20 text-emerald-100 shadow-[0_0_22px_rgba(52,211,153,0.13)]'
                        : 'border-white/10 bg-white/[0.06] text-emerald-100/65 group-hover:border-emerald-200/25 group-hover:text-emerald-100'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="min-w-0 flex-1 text-sm font-semibold leading-6 text-white sm:text-[15px]">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 border-emerald-200/30 bg-emerald-300/15 text-emerald-200'
                        : 'border-white/10 bg-white/[0.045] text-emerald-100/65 group-hover:border-emerald-200/25 group-hover:text-emerald-100'
                    }`}
                  >
                    <FaChevronDown className="text-xs" />
                  </span>
                </button>

                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mx-5 h-px bg-gradient-to-r from-emerald-300/35 via-white/10 to-transparent" />
                    <div className="flex gap-3 px-5 pb-5 pt-4 sm:pb-6">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-200/15 bg-emerald-300/[0.08] text-emerald-200/80">
                        <FaPaw className="text-[11px]" />
                      </span>
                      <p className="text-sm leading-7 text-emerald-50/70">{item.answer}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
