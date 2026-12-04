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
  FaBolt,
  FaInfoCircle,
} from 'react-icons/fa';

import eimg1 from '../assets/expert-alisa.webp';
import eimg4 from '../assets/expert-ryan.webp';
import eimg3 from '../assets/expert-maya.webp';
import auth from '../firebase/firebase.config';
import './ExpartSection.css';

const BACKEND_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? 'http://localhost:3000'
    : 'https://pawmart-backend-tav8.onrender.com');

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

const TIME_SLOTS = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM',
  '4:00 PM - 5:00 PM',
];

const APPOINTMENT_REASONS = [
  'Routine wellness check',
  'Skin, coat or itching concern',
  'Nutrition or digestion concern',
  'Vaccination guidance',
  'Behaviour or training support',
  'Other concern',
];

const getDhakaDateString = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const addDaysToDateString = (dateString, days) => {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, '0'),
    String(date.getUTCDate()).padStart(2, '0'),
  ].join('-');
};

const getTomorrowInDhaka = () => addDaysToDateString(getDhakaDateString(), 1);

const formatAppointmentDate = (dateString) => {
  if (!dateString) return 'Not selected';
  const date = new Date(`${dateString}T12:00:00+06:00`);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  });
};

const initialFormState = () => ({
  petName: '',
  petType: 'Cat',
  appointmentDate: getTomorrowInDhaka(),
  preferredTime: TIME_SLOTS[0],
  priority: 'standard',
  reason: APPOINTMENT_REASONS[0],
  phoneNumber: '',
  note: '',
});

const ExpartSection = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  const openBookingForm = (doctor) => {
    const user = auth.currentUser;
    if (!user || !user.email) {
      setError('Please log in before requesting an appointment.');
      return;
    }

    setError('');
    setSelectedDoctor(doctor);
    setBookingForm(initialFormState());
    setShowBookingForm(true);
  };

  const closeBookingForm = () => {
    if (isSubmitting) return;
    setShowBookingForm(false);
    setSelectedDoctor(null);
  };

  const updateBookingField = (event) => {
    const { name, value } = event.target;
    setBookingForm((current) => ({ ...current, [name]: value }));
  };

  const handleBookingSubmit = async (event) => {
    event.preventDefault();

    const user = auth.currentUser;
    if (!user || !user.email) {
      setError('Your login session has expired. Please log in again.');
      setShowBookingForm(false);
      return;
    }

    if (!selectedDoctor) return;

    if (!bookingForm.petName.trim()) {
      setError('Please enter your pet’s name.');
      return;
    }

    if (!bookingForm.appointmentDate || bookingForm.appointmentDate < getTomorrowInDhaka()) {
      setError('Please select a date from tomorrow onward.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch(`${BACKEND_URL}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorName: selectedDoctor.name,
          doctorSpecialty: selectedDoctor.specialty,
          customerEmail: user.email,
          petName: bookingForm.petName.trim(),
          petType: bookingForm.petType,
          appointmentDate: bookingForm.appointmentDate,
          preferredTime: bookingForm.preferredTime,
          priority: bookingForm.priority,
          reason: bookingForm.reason,
          phoneNumber: bookingForm.phoneNumber.trim(),
          note: bookingForm.note.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success === false) {
        throw new Error(data.message || `Appointment request failed (${response.status}).`);
      }

      setBooking(data.appointment || data);
      setShowBookingForm(false);
      setSelectedDoctor(null);
    } catch (bookingError) {
      console.error('PawMart appointment request error:', bookingError);
      setError(bookingError.message || 'Could not submit your appointment request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeConfirmation = () => setBooking(null);

  useEffect(() => {
    if (!booking && !showBookingForm) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        if (booking) setBooking(null);
        else {
          setShowBookingForm(false);
          setSelectedDoctor(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [booking, showBookingForm, isSubmitting]);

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
            Caring professionals for your pet’s health, comfort and happiness. Choose a specialist and request a suitable appointment time.
          </p>
          <div className="pm-expert-divider mx-auto mt-7 flex items-center justify-center gap-3" aria-hidden="true">
            <span />
            <FaPaw />
            <span />
          </div>
        </header>

        {/* Existing doctor cards and their visual design are intentionally preserved. */}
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
                    Flexible scheduling request
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openBookingForm(doctor)}
                  disabled={isSubmitting}
                  className="pm-expert-book-button group/button flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl border px-5 py-3 text-sm font-extrabold shadow-lg backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Book Appointment
                  <FaArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden="true" />
                </button>
              </div>
              <span className="pm-expert-card-bottom-line" aria-hidden="true" />
            </article>
          ))}
        </div>

        {error && !showBookingForm && (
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

      {/* Appointment scheduling form */}
      {showBookingForm && selectedDoctor && (
        <div
          className="pm-expert-modal-backdrop fixed inset-0 z-[10000] flex items-center justify-center p-3 backdrop-blur-lg sm:p-5"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeBookingForm();
          }}
        >
          <section
            className="pm-expert-modal pm-appt-dialog relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border p-5 shadow-2xl backdrop-blur-2xl sm:p-7"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-form-title"
          >
            <button
              type="button"
              onClick={closeBookingForm}
              aria-label="Close appointment form"
              disabled={isSubmitting}
              className="pm-expert-modal-close absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border transition"
            >
              <FaTimes />
            </button>

            <div className="mb-6 flex items-start gap-3 pr-10">
              <div className="pm-expert-modal-paw flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-xl">
                <FaCalendarCheck />
              </div>
              <div>
                <p className="pm-appt-kicker text-[10px] font-extrabold uppercase tracking-[0.2em]">PAWMART APPOINTMENT DESK</p>
                <h2 id="appointment-form-title" className="mt-1 text-xl font-black sm:text-2xl">Schedule your visit</h2>
                <p className="mt-1 text-sm">Choose a preferred date and time for your pet.</p>
              </div>
            </div>

            <div className="pm-appt-doctor mb-6 flex items-center gap-3 rounded-2xl border p-3 sm:p-4">
              <img src={selectedDoctor.image} alt={selectedDoctor.name} className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="pm-appt-kicker text-[9px] font-bold uppercase tracking-[0.16em]">Selected specialist</p>
                <p className="truncate text-sm font-extrabold">{selectedDoctor.name}</p>
                <p className="truncate text-xs">{selectedDoctor.specialty}</p>
              </div>
              <span className="pm-appt-doctor-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border">
                <FaUserMd />
              </span>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-5">
              <div>
                <h3 className="mb-3 text-sm font-extrabold">Pet details</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="pm-appt-field">
                    <span>Pet name *</span>
                    <input
                      className="pm-appt-input"
                      name="petName"
                      value={bookingForm.petName}
                      onChange={updateBookingField}
                      placeholder="e.g. Milo"
                      maxLength={80}
                      required
                    />
                  </label>
                  <label className="pm-appt-field">
                    <span>Pet type *</span>
                    <select className="pm-appt-input" name="petType" value={bookingForm.petType} onChange={updateBookingField} required>
                      <option value="Cat">Cat</option>
                      <option value="Dog">Dog</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-extrabold">Preferred schedule</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="pm-appt-field">
                    <span>Preferred date *</span>
                    <input
                      className="pm-appt-input"
                      type="date"
                      name="appointmentDate"
                      min={getTomorrowInDhaka()}
                      value={bookingForm.appointmentDate}
                      onChange={updateBookingField}
                      required
                    />
                    <small>Appointments can be requested from tomorrow onward.</small>
                  </label>
                  <label className="pm-appt-field">
                    <span>Preferred time window *</span>
                    <select className="pm-appt-input" name="preferredTime" value={bookingForm.preferredTime} onChange={updateBookingField} required>
                      {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                    </select>
                    <small>Daily service window: 10:00 AM – 5:00 PM.</small>
                  </label>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-extrabold">Request priority</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className={`pm-appt-priority ${bookingForm.priority === 'standard' ? 'is-selected' : ''}`}>
                    <input type="radio" name="priority" value="standard" checked={bookingForm.priority === 'standard'} onChange={updateBookingField} />
                    <span className="pm-appt-priority-icon"><FaCalendarCheck /></span>
                    <span className="min-w-0">
                      <strong>Standard request</strong>
                      <small>Regular appointment review</small>
                    </span>
                  </label>
                  <label className={`pm-appt-priority pm-appt-priority-urgent ${bookingForm.priority === 'urgent' ? 'is-selected' : ''}`}>
                    <input type="radio" name="priority" value="urgent" checked={bookingForm.priority === 'urgent'} onChange={updateBookingField} />
                    <span className="pm-appt-priority-icon"><FaBolt /></span>
                    <span className="min-w-0">
                      <strong>Urgent request</strong>
                      <small>Flag this request for priority review</small>
                    </span>
                  </label>
                </div>
                {bookingForm.priority === 'urgent' && (
                  <div className="pm-appt-urgent-note mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs leading-5" role="note">
                    <FaInfoCircle className="mt-0.5 shrink-0" />
                    <p>Urgent priority flags your request for faster review; it does not guarantee an immediate or same-day slot. For breathing difficulty, collapse, seizures, severe bleeding or suspected poisoning, contact an emergency veterinary service immediately instead of waiting for this request.</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="mb-3 text-sm font-extrabold">Reason for visit</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="pm-appt-field">
                    <span>Appointment reason *</span>
                    <select className="pm-appt-input" name="reason" value={bookingForm.reason} onChange={updateBookingField} required>
                      {APPOINTMENT_REASONS.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
                    </select>
                  </label>
                  <label className="pm-appt-field">
                    <span>Contact number (optional)</span>
                    <input className="pm-appt-input" type="tel" name="phoneNumber" value={bookingForm.phoneNumber} onChange={updateBookingField} placeholder="Your phone number" maxLength={30} />
                  </label>
                  <label className="pm-appt-field sm:col-span-2">
                    <span>Additional note (optional)</span>
                    <textarea className="pm-appt-input min-h-[88px] resize-y" name="note" value={bookingForm.note} onChange={updateBookingField} placeholder="Share any helpful details about your pet..." maxLength={1000} rows={3} />
                  </label>
                </div>
              </div>

              {error && (
                <div className="pm-appt-inline-error rounded-xl border px-3 py-2 text-sm" role="alert">{error}</div>
              )}

              <div className="pm-appt-disclaimer rounded-xl border p-3 text-xs leading-5">
                Your selected time is a preference, not a confirmed slot. PawMart will review availability and contact you to confirm the appointment. No online consultation or emergency service is provided through this form.
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeBookingForm} disabled={isSubmitting} className="pm-appt-secondary-button rounded-xl border px-5 py-3 text-sm font-bold transition disabled:opacity-50">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="pm-expert-modal-done inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-extrabold shadow-lg transition disabled:cursor-not-allowed disabled:opacity-60">
                  {isSubmitting ? 'Sending request...' : 'Submit appointment request'}
                  {!isSubmitting && <FaArrowRight />}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Professional request receipt — not a false availability confirmation. */}
      {booking && (
        <div
          className="pm-expert-modal-backdrop fixed inset-0 z-[10001] flex items-center justify-center p-3 backdrop-blur-lg sm:p-5"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeConfirmation();
          }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="appointment-confirmation-title" className="pm-expert-modal relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[30px] border p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
            <button type="button" onClick={closeConfirmation} aria-label="Close confirmation" className="pm-expert-modal-close absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border transition">
              <FaTimes />
            </button>
            <div className="pm-expert-modal-paw mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border text-3xl">
              <FaPaw />
            </div>
            <div className="mt-5 text-center">
              <FaCheckCircle className="pm-expert-modal-success mx-auto mb-2 text-2xl" />
              <h2 id="appointment-confirmation-title" className="text-2xl font-extrabold">Appointment Request Received!</h2>
              <p className="mt-2 text-sm leading-6">Your request has been saved. The PawMart team will review your preferred time and contact you to confirm availability.</p>
            </div>

            <div className="pm-expert-modal-details my-6 space-y-3 rounded-2xl border p-4 text-sm">
              <div className="flex items-start justify-between gap-3"><span>Specialist</span><strong className="text-right">{booking.doctorName}</strong></div>
              <div className="flex items-start justify-between gap-3"><span>Pet</span><strong className="text-right">{booking.petName || 'Not provided'} ({booking.petType || 'Pet'})</strong></div>
              <div className="flex items-start justify-between gap-3"><span>Preferred date</span><strong className="text-right">{formatAppointmentDate(booking.appointmentDate)}</strong></div>
              <div className="flex items-start justify-between gap-3"><span>Preferred time</span><strong className="text-right">{booking.preferredTime || booking.visitingHours || 'To be arranged'}</strong></div>
              <div className="flex items-start justify-between gap-3"><span>Priority</span><strong className="text-right">{booking.priority === 'urgent' ? 'Urgent review requested' : 'Standard request'}</strong></div>
              <div className="flex items-start justify-between gap-3"><span>Request status</span><strong className="text-right">{booking.status || 'Pending confirmation'}</strong></div>
              {booking._id && <div className="flex items-start justify-between gap-3 border-t pt-3"><span>Reference ID</span><strong className="break-all text-right">{String(booking._id)}</strong></div>}
            </div>

            {booking.priority === 'urgent' && (
              <div className="pm-appt-urgent-note mb-5 rounded-xl border p-3 text-xs leading-5">
                Urgent priority has been recorded for review. It is not an emergency-care service and does not guarantee immediate availability.
              </div>
            )}

            <p className="pm-expert-modal-note mb-6 text-center text-xs leading-5">
              Please wait for the team to confirm the final appointment time. Thank you for choosing PawMart!
            </p>
            <button type="button" onClick={closeConfirmation} className="pm-expert-modal-done w-full rounded-2xl border px-5 py-3 font-extrabold shadow-md transition-all duration-300 hover:-translate-y-0.5">
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExpartSection;
