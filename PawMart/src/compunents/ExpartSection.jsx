import { useEffect, useState } from 'react';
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
import './ExpartSection.css';

const BACKEND_URL = 'https://pawmart-backend-tav8.onrender.com';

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
        headers: { 'Content-Type': 'application/json' },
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
    <section className="pm-expert-section relative isolate overflow-hidden py-20 sm:py-24">
      <span className="pm-expert-ambient pm-expert-ambient-left" aria-hidden="true" />
      <span className="pm-expert-ambient pm-expert-ambient-right" aria-hidden="true" />
      <span className="pm-expert-orbit pm-expert-orbit-left" aria-hidden="true" />
      <span className="pm-expert-orbit pm-expert-orbit-right" aria-hidden="true" />

      <MyContainer>
        <header className="pm-expert-header mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="pm-expert-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.22em] shadow-lg backdrop-blur-2xl sm:text-xs">
            <FaShieldAlt aria-hidden="true" />
            Trusted pet care network
          </div>

          <h2 className="pm-expert-heading text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            Meet Our <span className="pm-expert-heading-accent">Pet Heroes</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base">
            Caring professionals for your pet’s health, comfort and happiness. Choose a specialist and book your appointment with ease.
          </p>
          <div className="pm-expert-divider mx-auto mt-7 flex items-center justify-center gap-3" aria-hidden="true">
            <span />
            <FaPaw />
            <span />
          </div>
        </header>

        <div className="pm-expert-grid grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {doctors.map((doctor) => (
            <article key={doctor.id} className="pm-expert-card group relative isolate overflow-hidden rounded-[30px] border backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2">
              <span className="pm-expert-card-glow" aria-hidden="true" />

              <div className="pm-expert-photo-wrap relative m-3 overflow-hidden rounded-[23px] sm:m-4">
                <img
                  src={doctor.image}
                  alt={`${doctor.name} — ${doctor.specialty}`}
                  loading="lazy"
                  decoding="async"
                  className="pm-expert-photo h-[285px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045] sm:h-[310px]"
                />
                <div className="pm-expert-photo-shade absolute inset-0" />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
                  <span className="pm-expert-role-chip inline-flex max-w-[78%] items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] shadow-xl backdrop-blur-2xl sm:text-[11px]">
                    <span className="pm-expert-status-dot h-1.5 w-1.5 rounded-full" />
                    {doctor.role}
                  </span>
                  <span className="pm-expert-photo-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border text-lg shadow-xl backdrop-blur-2xl">
                    <FaUserMd aria-hidden="true" />
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div className="pm-expert-experience min-w-0 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-2xl">
                    <p className="pm-expert-overline text-[9px] font-bold uppercase tracking-[0.18em]">Professional experience</p>
                    <p className="pm-expert-experience-value mt-1 text-sm font-extrabold tracking-wide sm:text-base">{doctor.experience}</p>
                  </div>
                  <span className="pm-expert-photo-paw flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border shadow-xl backdrop-blur-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                    <FaPaw aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="pm-expert-card-kicker mb-2 text-[10px] font-bold uppercase tracking-[0.18em]">PawMart care professional</p>
                    <h3 className="pm-expert-doctor-name text-xl font-black tracking-tight sm:text-2xl">{doctor.name}</h3>
                  </div>
                  <span className="pm-expert-verified mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-sm backdrop-blur-xl">
                    <FaShieldAlt aria-hidden="true" />
                  </span>
                </div>

                <p className="pm-expert-specialty mt-3 min-h-[48px] text-sm leading-6">{doctor.specialty}</p>

                <div className="pm-expert-meta my-5 grid grid-cols-2 gap-2 rounded-2xl border p-3 text-[11px] font-semibold backdrop-blur-xl sm:text-xs">
                  <span className="flex items-center gap-2">
                    <FaCalendarCheck className="pm-expert-meta-icon shrink-0" aria-hidden="true" />
                    Appointment booking
                  </span>
                  <span className="flex items-center gap-2">
                    <FaClock className="pm-expert-meta-icon shrink-0" aria-hidden="true" />
                    Easy scheduling
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleBooking(doctor)}
                  disabled={loadingDoctor === doctor.name}
                  aria-busy={loadingDoctor === doctor.name}
                  className="pm-expert-book-button group/button flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl border px-5 py-3 text-sm font-extrabold shadow-lg backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingDoctor === doctor.name ? 'Booking appointment...' : 'Book Appointment'}
                  {loadingDoctor !== doctor.name && <FaArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden="true" />}
                </button>
              </div>
              <span className="pm-expert-card-bottom-line" aria-hidden="true" />
            </article>
          ))}
        </div>

        {error && (
          <div className="pm-expert-alert mx-auto mt-7 max-w-2xl" role="alert">
            <div className="flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-sm shadow-lg backdrop-blur-xl">
              <span>{error}</span>
              <button type="button" className="rounded-lg px-3 py-1.5 font-semibold transition" onClick={() => setError('')}>
                Close
              </button>
            </div>
          </div>
        )}
      </MyContainer>

      {booking && (
        <div
          className="pm-expert-modal-backdrop fixed inset-0 z-[10000] flex items-center justify-center p-4 backdrop-blur-lg"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setBooking(null);
          }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="appointment-confirmation-title" className="pm-expert-modal relative w-full max-w-md overflow-hidden rounded-[30px] border p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
            <button type="button" onClick={() => setBooking(null)} aria-label="Close confirmation" className="pm-expert-modal-close absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border transition">
              <FaTimes />
            </button>
            <div className="pm-expert-modal-paw mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border text-3xl">🐾</div>
            <div className="mt-5 text-center">
              <FaCheckCircle className="pm-expert-modal-success mx-auto mb-2 text-2xl" />
              <h2 id="appointment-confirmation-title" className="text-2xl font-extrabold">Appointment Confirmed!</h2>
              <p className="mt-2 text-sm leading-6">Your appointment has been booked successfully.</p>
            </div>
            <div className="pm-expert-modal-details my-6 space-y-3 rounded-2xl border p-4 text-sm">
              <p><strong>Doctor:</strong> {booking.doctorName}</p>
              <p><strong>Appointment Date:</strong> {formattedDate}</p>
              <p><strong>Visiting Hours:</strong> {booking.visitingHours || '10:00 AM - 5:00 PM'}</p>
            </div>
            <p className="pm-expert-modal-note mb-6 text-center text-xs leading-5">
              Please visit us on your appointment date during the scheduled visiting hours. Thank you for choosing PawMart!
            </p>
            <button type="button" onClick={() => setBooking(null)} className="pm-expert-modal-done w-full rounded-2xl border px-5 py-3 font-extrabold shadow-md transition-all duration-300 hover:-translate-y-0.5">
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExpartSection;
