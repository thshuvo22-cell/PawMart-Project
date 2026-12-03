import React, { useEffect, useState } from 'react';
import MyContainer from './MyContainer';
import {
  FaCalendarCheck,
  FaClock,
  FaShieldAlt,
  FaUserMd,
  FaArrowRight,
  FaTimes,
  FaCheckCircle,
  FaPaw,
} from 'react-icons/fa';

import eimg1 from '../assets/expert-alisa.webp';
import eimg4 from '../assets/expert-ryan.webp';
import eimg3 from '../assets/expert-maya.webp';

import auth from '../firebase/firebase.config';

const BACKEND_URL = 'https://pawmart-backend-tav8.onrender.com';

// Existing names, specialties and experience details are preserved.
const doctors = [
  {
    id: 1,
    name: 'Dr. Alisa Snow',
    specialty: 'Winter Dermatology & Paw Care',
    experience: '3 Years Experience',
    image: eimg1,
    role: 'Pet Health Specialist',
  },
  {
    id: 2,
    name: 'Dr. Ryan Miller',
    specialty: 'Pet Health & Preventive Care',
    experience: '8 Years Experience',
    image: eimg4,
    role: 'Preventive Care Specialist',
  },
  {
    id: 3,
    name: 'Maya Wilson',
    specialty: 'Pet Training & Pet Care',
    experience: '10 Years Experience',
    image: eimg3,
    role: 'Pet Training Specialist',
  },
];

const ExpartSection = () => {
  const [loadingDoctor, setLoadingDoctor] = useState('');
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  const handleBooking = async (doctor) => {
    const user = auth.currentUser;

    if (!user || !user.email) {
      setError('Please log in to book an appointment.');
      return;
    }

    setLoadingDoctor(doctor.name);
    setError('');

    try {
      const response = await fetch(`${BACKEND_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          doctorName: doctor.name,
          doctorSpecialty: doctor.specialty,
          customerEmail: user.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Appointment booking failed.');
      }

      setBooking(data.appointment);
    } catch (err) {
      console.error('Booking error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoadingDoctor('');
    }
  };

  const formattedDate = booking?.appointmentDate
    ? new Date(`${booking.appointmentDate}T12:00:00+06:00`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Dhaka',
      })
    : '';

  useEffect(() => {
    if (!booking) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setBooking(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [booking]);

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24">
      {/* Ambient glass lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full blur-[100px]"
        style={{ background: 'color-mix(in srgb, var(--color-secondary) 24%, transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full blur-[110px]"
        style={{ background: 'color-mix(in srgb, var(--color-primary) 19%, transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 rounded-full blur-[110px]"
        style={{ background: 'color-mix(in srgb, var(--color-accent) 12%, transparent)' }}
      />

      <MyContainer>
        {/* Premium section introduction */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.22em] shadow-lg backdrop-blur-2xl sm:text-xs"
            style={{
              background: 'color-mix(in srgb, var(--color-secondary) 20%, transparent)',
              borderColor: 'color-mix(in srgb, var(--color-base-content) 16%, transparent)',
              color: 'var(--color-base-content)',
              boxShadow: '0 8px 30px color-mix(in srgb, var(--color-primary) 10%, transparent)',
            }}
          >
            <FaShieldAlt className="text-sm" />
            Trusted pet care network
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-base-content sm:text-4xl lg:text-5xl">
            Meet Our <span className="bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-secondary)] bg-clip-text text-transparent">Pet Heroes</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-base-content/70 sm:text-base">
            Caring professionals for your pet’s health, comfort and happiness. Choose a specialist and book your appointment with ease.
          </p>
          <div className="mx-auto mt-7 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 rounded-full" style={{ background: 'var(--color-secondary)' }} />
            <FaPaw className="text-sm" style={{ color: 'var(--color-primary)' }} />
            <span className="h-px w-10 rounded-full" style={{ background: 'var(--color-secondary)' }} />
          </div>
        </div>

        {/* Expert profile cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {doctors.map((doctor) => (
            <article
              key={doctor.id}
              className="group relative isolate overflow-hidden rounded-[30px] border shadow-[0_18px_55px_rgba(5,15,9,0.18)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(5,15,9,0.28)]"
              style={{
                background: 'linear-gradient(145deg, color-mix(in srgb, var(--color-base-100) 83%, transparent), color-mix(in srgb, var(--color-secondary) 13%, transparent))',
                borderColor: 'color-mix(in srgb, var(--color-base-content) 17%, transparent)',
              }}
            >
              {/* Soft corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: 'color-mix(in srgb, var(--color-accent) 24%, transparent)', opacity: 0.55 }}
              />

              <div className="relative m-3 overflow-hidden rounded-[23px] sm:m-4">
                <img
                  src={doctor.image}
                  alt={`${doctor.name} — ${doctor.specialty}`}
                  loading="lazy"
                  decoding="async"
                  className="h-[285px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.055] sm:h-[310px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B14]/90 via-[#101B14]/10 to-[#101B14]/10" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
                  <span
                    className="inline-flex max-w-[78%] items-center gap-2 rounded-full border border-white/25 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-xl backdrop-blur-2xl sm:text-[11px]"
                    style={{ background: 'rgba(17, 35, 24, 0.50)' }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.95)]" />
                    {doctor.role}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-lg text-white shadow-xl backdrop-blur-2xl">
                    <FaUserMd />
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div className="min-w-0 rounded-2xl border border-white/25 px-4 py-3 text-white shadow-2xl backdrop-blur-2xl" style={{ background: 'rgba(15, 31, 22, 0.53)' }}>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/65">Professional experience</p>
                    <p className="mt-1 text-sm font-extrabold tracking-wide sm:text-base">{doctor.experience}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white shadow-xl backdrop-blur-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                    <FaPaw />
                  </span>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--color-primary)' }}>
                      PawMart care professional
                    </p>
                    <h3 className="text-xl font-black tracking-tight text-base-content sm:text-2xl">
                      {doctor.name}
                    </h3>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-sm backdrop-blur-xl" style={{
                    color: 'var(--color-primary)',
                    background: 'color-mix(in srgb, var(--color-secondary) 20%, transparent)',
                    borderColor: 'color-mix(in srgb, var(--color-base-content) 12%, transparent)',
                  }}>
                    <FaShieldAlt />
                  </span>
                </div>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-base-content/70">
                  {doctor.specialty}
                </p>

                <div
                  className="my-5 grid grid-cols-2 gap-2 rounded-2xl border p-3 text-[11px] font-semibold text-base-content/75 backdrop-blur-xl sm:text-xs"
                  style={{
                    background: 'color-mix(in srgb, var(--color-base-100) 45%, transparent)',
                    borderColor: 'color-mix(in srgb, var(--color-base-content) 11%, transparent)',
                  }}
                >
                  <span className="flex items-center gap-2">
                    <FaCalendarCheck className="shrink-0" style={{ color: 'var(--color-primary)' }} />
                    Appointment booking
                  </span>
                  <span className="flex items-center gap-2">
                    <FaClock className="shrink-0" style={{ color: 'var(--color-primary)' }} />
                    Easy scheduling
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleBooking(doctor)}
                  disabled={loadingDoctor === doctor.name}
                  aria-busy={loadingDoctor === doctor.name}
                  className="group/button flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl border px-5 py-3 text-sm font-extrabold shadow-lg backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                  style={{
                    background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 90%, transparent), color-mix(in srgb, var(--color-secondary) 82%, transparent))',
                    color: 'var(--color-primary-content)',
                    borderColor: 'color-mix(in srgb, var(--color-base-content) 15%, transparent)',
                  }}
                >
                  {loadingDoctor === doctor.name ? 'Booking appointment...' : 'Book Appointment'}
                  {loadingDoctor !== doctor.name && (
                    <FaArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                  )}
                </button>
              </div>

              <span className="pointer-events-none absolute bottom-0 left-8 right-8 h-px opacity-70" style={{ background: 'linear-gradient(90deg, transparent, var(--color-secondary), transparent)' }} />
            </article>
          ))}
        </div>

        {/* Booking error */}
        {error && (
          <div className="mx-auto mt-7 max-w-2xl" role="alert">
            <div
              className="flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-sm shadow-lg backdrop-blur-xl"
              style={{
                background: 'color-mix(in srgb, var(--color-error) 12%, var(--color-base-100))',
                borderColor: 'color-mix(in srgb, var(--color-error) 35%, transparent)',
                color: 'var(--color-base-content)',
              }}
            >
              <span>{error}</span>
              <button
                type="button"
                className="rounded-lg px-3 py-1.5 font-semibold transition hover:bg-black/5"
                onClick={() => setError('')}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </MyContainer>

      {/* Appointment confirmation modal */}
      {booking && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#101B14]/70 p-4 backdrop-blur-lg"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setBooking(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-confirmation-title"
            className="relative w-full max-w-md overflow-hidden rounded-[30px] border p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            style={{
              background: 'color-mix(in srgb, var(--color-base-100) 91%, transparent)',
              color: 'var(--color-base-content)',
              borderColor: 'color-mix(in srgb, var(--color-base-content) 16%, transparent)',
            }}
          >
            <button
              type="button"
              onClick={() => setBooking(null)}
              aria-label="Close confirmation"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-base-300 bg-base-100/70 text-base-content/70 transition hover:bg-base-200"
            >
              <FaTimes />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-base-300 bg-base-200 text-3xl">
              🐾
            </div>

            <div className="mt-5 text-center">
              <FaCheckCircle className="mx-auto mb-2 text-2xl" style={{ color: 'var(--color-success)' }} />
              <h2 id="appointment-confirmation-title" className="text-2xl font-extrabold">
                Appointment Confirmed!
              </h2>
              <p className="mt-2 text-sm leading-6 text-base-content/70">
                Your appointment has been booked successfully.
              </p>
            </div>

            <div
              className="my-6 space-y-3 rounded-2xl border p-4 text-sm"
              style={{
                background: 'color-mix(in srgb, var(--color-secondary) 16%, transparent)',
                borderColor: 'color-mix(in srgb, var(--color-base-content) 12%, transparent)',
              }}
            >
              <p><strong>Doctor:</strong> {booking.doctorName}</p>
              <p><strong>Appointment Date:</strong> {formattedDate}</p>
              <p><strong>Visiting Hours:</strong> {booking.visitingHours || '10:00 AM - 5:00 PM'}</p>
            </div>

            <p className="mb-6 text-center text-xs leading-5 text-base-content/65">
              Please visit us on your appointment date during the scheduled visiting hours. Thank you for choosing PawMart!
            </p>

            <button
              type="button"
              onClick={() => setBooking(null)}
              className="w-full rounded-2xl border px-5 py-3 font-extrabold shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                background: 'var(--color-primary)',
                color: 'var(--color-primary-content)',
                borderColor: 'color-mix(in srgb, var(--color-primary) 70%, transparent)',
              }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .group, .group img, .group button { transition: none !important; }
        }
      `}</style>
    </section>
  );
};

export default ExpartSection;
