import React, { useContext, useEffect, useState } from 'react';
import { FaPaw, FaEnvelope, FaLock, FaUser, FaCalendarCheck, FaHeart, FaUsers, FaEye } from 'react-icons/fa';
import { IoEyeOff } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router';
import { updateProfile } from 'firebase/auth';
import { toast } from 'react-toastify';
import auth from '../firebase/firebase.config';
import { AuthContext } from '../Provider/AuthProvider';
import googleimg from '../assets/images.png';
import catHero from '../assets/pawmart-cats-hero.webp';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://pawmart-backend-tav8.onrender.com';

const DARK_THEME_NAMES = [
  'dark', 'night', 'dracula', 'business', 'coffee', 'dim',
  'black', 'forest', 'luxury', 'synthwave',
];

const readIsDarkTheme = () => {
  if (typeof document === 'undefined') return false;

  const root = document.documentElement;
  const body = document.body;
  let storedTheme = '';

  try {
    storedTheme = localStorage.getItem('theme') || '';
  } catch {
    // Ignore unavailable localStorage.
  }

  const themeName = [
    root.getAttribute('data-theme'),
    body?.getAttribute('data-theme'),
    root.getAttribute('data-bs-theme'),
    storedTheme,
  ].filter(Boolean).join(' ').toLowerCase();

  const classNames = `${root.className || ''} ${body?.className || ''}`.toLowerCase();

  return (
    classNames.includes('dark') ||
    DARK_THEME_NAMES.some((name) => themeName.includes(name))
  );
};

const useAppTheme = () => {
  const [isDark, setIsDark] = useState(readIsDarkTheme);

  useEffect(() => {
    const updateTheme = () => setIsDark(readIsDarkTheme());
    const observer = new MutationObserver(updateTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'data-bs-theme'],
    });

    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class', 'data-theme', 'data-bs-theme'],
      });
    }

    window.addEventListener('storage', updateTheme);
    return () => {
      observer.disconnect();
      window.removeEventListener('storage', updateTheme);
    };
  }, []);

  return isDark;
};

const AuthHero = ({ isDark }) => (
  <aside
    className="flex min-h-[390px] flex-col overflow-hidden lg:min-h-[690px]"
    style={{ backgroundColor: isDark ? '#344033' : '#A1A995' }}
  >
    <div className="relative h-[230px] shrink-0 overflow-hidden sm:h-[300px] lg:h-[365px]">
      <img
        src={catHero}
        alt="Two adorable kittens resting together on a soft blanket"
        className="h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{ background: `linear-gradient(transparent, ${isDark ? '#344033' : '#A1A995'})` }}
      />
      <div className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/75 px-3 py-2 text-xs font-semibold text-[#4F594C] shadow-sm backdrop-blur-sm">
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#71866C]" />
        Made for pet lovers
      </div>
    </div>

    <div className="flex flex-1 flex-col justify-center px-6 pb-8 pt-3 text-[#F7F6F0] sm:px-9 lg:px-10 lg:pb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-white/80">
        Welcome to PawMart
      </p>
      <h2 className="max-w-lg text-3xl font-extrabold leading-tight sm:text-4xl">
        A happier life for every furry friend.
      </h2>
      <p className="mt-4 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
        Create your account to explore pet-care services, connect with experts and become part of our pet-loving community.
      </p>

      <div className="mt-8 grid grid-cols-3 gap-2 border-t border-white/30 pt-5">
        <div className="flex flex-col items-center gap-2 text-center">
          <FaCalendarCheck className="text-2xl" />
          <span className="text-xs font-semibold sm:text-sm">Vet Appointments</span>
        </div>
        <div className="flex flex-col items-center gap-2 border-x border-white/30 text-center">
          <FaHeart className="text-2xl" />
          <span className="text-xs font-semibold sm:text-sm">Pet Care</span>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <FaUsers className="text-2xl" />
          <span className="text-xs font-semibold sm:text-sm">Community</span>
        </div>
      </div>
    </div>
  </aside>
);

const Signup = () => {
  const isDark = useAppTheme();
  const navigate = useNavigate();
  const {
    signupWithEmailAndPassword,
    setUser,
    handleGoogleSignin,
  } = useContext(AuthContext);

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const pageBackground = isDark ? '#151B15' : '#E9EBE3';
  const panelBackground = isDark ? '#202820' : '#F7F6F0';
  const primaryText = isDark ? '#F7F6F0' : '#292E27';
  const mutedText = isDark ? '#B9C3B5' : '#747A70';
  const inputBackground = isDark ? '#293328' : '#FFFFFF';
  const inputBorder = isDark ? '#4A5847' : '#D5D8CD';

  const saveUserToDatabase = async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        console.warn('User profile sync returned:', response.status);
        toast.info('Your account is ready, but profile syncing may take a moment.');
      }
    } catch (error) {
      console.error('User profile sync error:', error);
      toast.info('Your account is ready, but profile syncing could not finish.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const name = form.name.value.trim();
    const photoURL = form.photoUrl.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!name) {
      toast.error('Please enter your full name.');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error('Password must contain at least one uppercase letter.');
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error('Password must contain at least one lowercase letter.');
      return;
    }

    setSubmitting(true);
    try {
      const userCredential = await signupWithEmailAndPassword(email, password);

      await updateProfile(userCredential.user, {
        displayName: name,
        photoURL: photoURL || null,
      });

      await saveUserToDatabase({
        name,
        email,
        photoURL: photoURL || '',
      });

      const updatedUser = auth.currentUser || userCredential.user;
      setUser(updatedUser);
      toast.success('Your PawMart account has been created!');
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Signup error:', error);
      const messages = {
        'auth/email-already-in-use': 'An account already exists with this email.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Please choose a stronger password.',
        'auth/network-request-failed': 'Network error. Check your internet connection.',
      };
      toast.error(messages[error.code] || error.message || 'Signup failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const googleSignin = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const result = await handleGoogleSignin();
      const user = result.user;

      await saveUserToDatabase({
        name: user.displayName || 'PawMart User',
        email: user.email,
        photoURL: user.photoURL || '',
      });

      setUser(user);
      toast.success('Google signup successful!');
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Google signup error:', error);
      toast.error(error.message || 'Google signup failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-3 py-6 sm:px-6 sm:py-10"
      style={{ backgroundColor: pageBackground }}
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#A1A995]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#4F594C]/15 blur-3xl" />

      <div
        className="relative grid w-full max-w-6xl overflow-hidden rounded-[28px] border shadow-2xl lg:grid-cols-[0.92fr_1.08fr]"
        style={{ backgroundColor: panelBackground, borderColor: inputBorder }}
      >
        <section
          className="flex items-center justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12"
          style={{ backgroundColor: panelBackground, color: primaryText }}
        >
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-3" aria-label="PawMart home">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F594C] text-2xl text-[#F7F6F0] shadow-md">
                <FaPaw />
              </span>
              <span>
                <span className="block text-2xl font-extrabold tracking-tight" style={{ color: primaryText }}>PawMart</span>
                <span className="block text-xs font-medium" style={{ color: mutedText }}>Pet Care & Community</span>
              </span>
            </Link>

            <div className="mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#829078]">Join our pet-loving community</p>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: primaryText }}>
                Create your account
              </h1>
              <p className="mt-2 text-sm leading-6" style={{ color: mutedText }}>
                A caring space for you and your furry family members.
              </p>
            </div>

            <button
              type="button"
              onClick={googleSignin}
              disabled={submitting}
              className="flex w-full items-center justify-center gap-3 rounded-xl border px-4 py-3 font-semibold transition hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              style={{ backgroundColor: isDark ? '#293328' : '#FFFFFF', borderColor: inputBorder, color: primaryText }}
            >
              <img src={googleimg} alt="" className="h-5 w-5 object-contain" />
              Continue with Google
            </button>

            <div className="my-5 flex items-center gap-4">
              <span className="h-px flex-1" style={{ backgroundColor: inputBorder }} />
              <span className="text-xs font-medium" style={{ color: mutedText }}>or sign up with email</span>
              <span className="h-px flex-1" style={{ backgroundColor: inputBorder }} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold" style={{ color: primaryText }}>Full name</span>
                <span
                  className="flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-[#829078] focus-within:ring-2 focus-within:ring-[#A1A995]/40"
                  style={{ backgroundColor: inputBackground, borderColor: inputBorder }}
                >
                  <FaUser className="shrink-0 text-[#829078]" />
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={80}
                    placeholder="Enter your full name"
                    className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9A9E94]"
                    style={{ color: primaryText }}
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold" style={{ color: primaryText }}>Photo URL <span className="font-normal" style={{ color: mutedText }}>(optional)</span></span>
                <input
                  name="photoUrl"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  className="h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-[#829078] focus:ring-2 focus:ring-[#A1A995]/40 placeholder:text-[#9A9E94]"
                  style={{ backgroundColor: inputBackground, borderColor: inputBorder, color: primaryText }}
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold" style={{ color: primaryText }}>Email address</span>
                <span
                  className="flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-[#829078] focus-within:ring-2 focus-within:ring-[#A1A995]/40"
                  style={{ backgroundColor: inputBackground, borderColor: inputBorder }}
                >
                  <FaEnvelope className="shrink-0 text-[#829078]" />
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="Enter your email"
                    className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9A9E94]"
                    style={{ color: primaryText }}
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold" style={{ color: primaryText }}>Password</span>
                <span
                  className="flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-[#829078] focus-within:ring-2 focus-within:ring-[#A1A995]/40"
                  style={{ backgroundColor: inputBackground, borderColor: inputBorder }}
                >
                  <FaLock className="shrink-0 text-[#829078]" />
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={6}
                    placeholder="At least 6 characters"
                    className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9A9E94]"
                    style={{ color: primaryText }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="rounded-md p-1 text-[#829078] hover:text-[#4F594C]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FaEye /> : <IoEyeOff />}
                  </button>
                </span>
                <span className="mt-1.5 block text-[11px]" style={{ color: mutedText }}>
                  Use at least 6 characters with uppercase and lowercase letters.
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-[#4F594C] px-5 py-3.5 font-bold text-[#F7F6F0] shadow-md transition hover:-translate-y-0.5 hover:bg-[#414A3E] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Creating account…' : 'Create account'}
                {!submitting && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <p className="mt-6 text-center text-sm" style={{ color: mutedText }}>
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-[#718168] underline-offset-4 hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </section>

        <AuthHero isDark={isDark} />
      </div>
    </main>
  );
};

export default Signup;
