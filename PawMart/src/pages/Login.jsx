import React, { useContext, useEffect, useState } from 'react';
import { FaPaw, FaEnvelope, FaLock, FaCalendarCheck, FaHeart, FaUsers, FaEye } from 'react-icons/fa';
import { IoEyeOff } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { signInWithEmailAndPassword } from 'firebase/auth';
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
        Because every pet deserves love & care.
      </h2>
      <p className="mt-4 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
        Find helpful pet-care guidance, book appointments, manage your pets and connect with a caring community.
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

const Login = () => {
  const isDark = useAppTheme();
  const navigate = useNavigate();
  const { setUser, handleGoogleSignin } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const pageBackground = isDark ? '#151B15' : '#E9EBE3';
  const panelBackground = isDark ? '#202820' : '#F7F6F0';
  const primaryText = isDark ? '#F7F6F0' : '#292E27';
  const mutedText = isDark ? '#B9C3B5' : '#747A70';
  const inputBackground = isDark ? '#293328' : '#FFFFFF';
  const inputBorder = isDark ? '#4A5847' : '#D5D8CD';

  const loginUser = async (userEmail, password) => {
    setSubmitting(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        userEmail,
        password
      );

      // Do not POST a default customer role here; that could overwrite an existing admin role.
      setUser(userCredential.user);
      toast.success('Welcome back to PawMart!');
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      const messages = {
        'auth/invalid-credential': 'Email or password is incorrect.',
        'auth/user-not-found': 'No account was found with this email.',
        'auth/wrong-password': 'Email or password is incorrect.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/network-request-failed': 'Network error. Check your internet connection.',
      };
      toast.error(messages[error.code] || error.message || 'Unable to log in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const userEmail = form.email.value.trim();
    const password = form.password.value;

    if (!userEmail || !password) {
      toast.error('Please enter your email and password.');
      return;
    }

    loginUser(userEmail, password);
  };

  const googleSignin = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const result = await handleGoogleSignin();
      const user = result.user;

      // Keep the existing Google-user sync behaviour. The backend can retain
      // any role already assigned to this account because no role is sent here.
      try {
        const response = await fetch(`${API_BASE_URL}/users`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            name: user.displayName || 'PawMart User',
            email: user.email,
            photoURL: user.photoURL || '',
          }),
        });
        if (!response.ok) {
          console.warn('Google user profile sync returned:', response.status);
        }
      } catch (syncError) {
        console.error('Google profile sync error:', syncError);
      }

      setUser(user);
      toast.success('Google login successful!');
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Google login error:', error);
      toast.error(error.message || 'Google login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForget = () => {
    if (!email.trim()) {
      toast.info('Enter your email first to reset your password.');
      return;
    }
    navigate(`/forget/${encodeURIComponent(email.trim())}`);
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
            <Link to="/" className="mb-9 inline-flex items-center gap-3" aria-label="PawMart home">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F594C] text-2xl text-[#F7F6F0] shadow-md">
                <FaPaw />
              </span>
              <span>
                <span className="block text-2xl font-extrabold tracking-tight" style={{ color: primaryText }}>PawMart</span>
                <span className="block text-xs font-medium" style={{ color: mutedText }}>Pet Care & Community</span>
              </span>
            </Link>

            <div className="mb-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#829078]">Your pet-care journey starts here</p>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: primaryText }}>
                Welcome back!
              </h1>
              <p className="mt-2 text-sm leading-6" style={{ color: mutedText }}>
                Log in to your PawMart account and continue caring for your furry friends.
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

            <div className="my-6 flex items-center gap-4">
              <span className="h-px flex-1" style={{ backgroundColor: inputBorder }} />
              <span className="text-xs font-medium" style={{ color: mutedText }}>or continue with email</span>
              <span className="h-px flex-1" style={{ backgroundColor: inputBorder }} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold" style={{ color: primaryText }}>Email address</span>
                <span
                  className="flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-[#829078] focus-within:ring-2 focus-within:ring-[#A1A995]/40"
                  style={{ backgroundColor: inputBackground, borderColor: inputBorder }}
                >
                  <FaEnvelope className="shrink-0 text-[#829078]" />
                  <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                    placeholder="Enter your email"
                    className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9A9E94]"
                    style={{ color: primaryText }}
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold" style={{ color: primaryText }}>Password</span>
                <span
                  className="flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-[#829078] focus-within:ring-2 focus-within:ring-[#A1A995]/40"
                  style={{ backgroundColor: inputBackground, borderColor: inputBorder }}
                >
                  <FaLock className="shrink-0 text-[#829078]" />
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9A9E94]"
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
              </label>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleForget}
                  className="text-sm font-semibold text-[#718168] underline-offset-4 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-[#4F594C] px-5 py-3.5 font-bold text-[#F7F6F0] shadow-md transition hover:-translate-y-0.5 hover:bg-[#414A3E] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Please wait…' : 'Log in'}
                {!submitting && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <p className="mt-7 text-center text-sm" style={{ color: mutedText }}>
              Don’t have an account?{' '}
              <Link to="/signup" className="font-bold text-[#718168] underline-offset-4 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </section>

        <AuthHero isDark={isDark} />
      </div>
    </main>
  );
};

export default Login;
