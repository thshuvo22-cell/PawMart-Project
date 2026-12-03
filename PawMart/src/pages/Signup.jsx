import React, { useContext, useEffect, useState } from 'react';
import {
  FaPaw,
  FaEnvelope,
  FaLock,
  FaUser,
  FaCalendarCheck,
  FaHeart,
  FaUsers,
  FaEye,
  FaArrowRight,
  FaShieldAlt,
  FaImage,
} from 'react-icons/fa';
import { IoEyeOff } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router';
import { updateProfile } from 'firebase/auth';
import { toast } from 'react-toastify';
import auth from '../firebase/firebase.config';
import { AuthContext } from '../Provider/AuthContext';
import googleimg from '../assets/images.png';
import catHero from '../assets/pawmart-cats-hero.webp';
import './AuthPages.css';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://pawmart-backend-tav8.onrender.com';

const DARK_THEME_NAMES = [
  'dark', 'night', 'dracula', 'business', 'coffee', 'dim',
  'black', 'forest', 'luxury', 'synthwave',
];

const readIsDarkTheme = () => {
  if (typeof document === 'undefined') return true;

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

const AuthVisual = () => (
  <aside className="pm-auth-visual pm-auth-visual-signup">
    <img
      className="pm-auth-visual-image"
      src={catHero}
      alt="Two adorable kittens resting together"
    />
    <div className="pm-auth-visual-overlay" />
    <div className="pm-auth-visual-topline">
      <span className="pm-auth-live-dot" />
      A caring community for every pet
    </div>

    <div className="pm-auth-visual-content">
      <span className="pm-auth-visual-eyebrow"><FaPaw /> JOIN THE PAWMART FAMILY</span>
      <h2>A happier life for every furry friend.</h2>
      <p>
        Create your account to explore pet-care services, connect with experts
        and become part of our pet-loving community.
      </p>

      <div className="pm-auth-benefits">
        <div className="pm-auth-benefit">
          <span><FaCalendarCheck /></span>
          <small>Vet appointments</small>
        </div>
        <div className="pm-auth-benefit">
          <span><FaHeart /></span>
          <small>Thoughtful pet care</small>
        </div>
        <div className="pm-auth-benefit">
          <span><FaUsers /></span>
          <small>Pet community</small>
        </div>
      </div>
    </div>

    <div className="pm-auth-visual-note">
      <span className="pm-auth-note-icon"><FaShieldAlt /></span>
      <span>
        <strong>One friendly place for pet parents</strong>
        <small>Care, connection and a little more joy.</small>
      </span>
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
    const name = form.elements.name.value.trim();
    const photoURL = form.elements.photoUrl.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;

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
    <main className={`pm-auth-page ${isDark ? 'pm-auth-dark' : 'pm-auth-light'}`}>
      <div className="pm-auth-orb pm-auth-orb-one" />
      <div className="pm-auth-orb pm-auth-orb-two" />
      <div className="pm-auth-orb pm-auth-orb-three" />

      <div className="pm-auth-shell pm-auth-signup-shell">
        <section className="pm-auth-form-panel pm-auth-form-panel-signup">
          <Link to="/" className="pm-auth-brand" aria-label="PawMart home">
            <span className="pm-auth-brand-mark"><FaPaw /></span>
            <span className="pm-auth-brand-copy">
              <strong>PawMart</strong>
              <small>Pet Care & Adoption Platform</small>
            </span>
          </Link>

          <div className="pm-auth-heading pm-auth-heading-signup">
            <span className="pm-auth-kicker"><FaPaw /> JOIN OUR PET-LOVING COMMUNITY</span>
            <h1>Create your <span>account.</span></h1>
            <p>A caring space for you and your furry family members.</p>
          </div>

          <button
            type="button"
            onClick={googleSignin}
            disabled={submitting}
            className="pm-auth-google"
          >
            <img src={googleimg} alt="" />
            <span>{submitting ? 'Please wait…' : 'Continue with Google'}</span>
            <FaArrowRight className="pm-auth-google-arrow" />
          </button>

          <div className="pm-auth-divider"><span>or sign up with email</span></div>

          <form onSubmit={handleSubmit} className="pm-auth-form pm-auth-form-signup">
            <label className="pm-auth-field">
              <span className="pm-auth-label">Full name</span>
              <span className="pm-auth-input-wrap">
                <FaUser className="pm-auth-input-icon" />
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  placeholder="Enter your full name"
                />
              </span>
            </label>

            <label className="pm-auth-field">
              <span className="pm-auth-label">Photo URL <span className="pm-auth-optional">(optional)</span></span>
              <span className="pm-auth-input-wrap">
                <FaImage className="pm-auth-input-icon" />
                <input
                  name="photoUrl"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                />
              </span>
            </label>

            <label className="pm-auth-field">
              <span className="pm-auth-label">Email address</span>
              <span className="pm-auth-input-wrap">
                <FaEnvelope className="pm-auth-input-icon" />
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                />
              </span>
            </label>

            <label className="pm-auth-field">
              <span className="pm-auth-label">Password</span>
              <span className="pm-auth-input-wrap">
                <FaLock className="pm-auth-input-icon" />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                />
                <button
                  type="button"
                  className="pm-auth-eye"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FaEye /> : <IoEyeOff />}
                </button>
              </span>
              <span className="pm-auth-helper">Use at least 6 characters with uppercase and lowercase letters.</span>
            </label>

            <button type="submit" disabled={submitting} className="pm-auth-submit">
              <span>{submitting ? 'Creating your account…' : 'Create PawMart account'}</span>
              {!submitting && <FaArrowRight />}
            </button>
          </form>

          <p className="pm-auth-switch pm-auth-switch-signup">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
          <p className="pm-auth-secure-note"><FaShieldAlt /> Your details are handled through secure sign-in.</p>
        </section>

        <AuthVisual />
      </div>
    </main>
  );
};

export default Signup;
