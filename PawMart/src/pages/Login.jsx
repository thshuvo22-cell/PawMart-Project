import React, { useContext, useEffect, useState } from 'react';
import {
  FaPaw,
  FaEnvelope,
  FaLock,
  FaCalendarCheck,
  FaHeart,
  FaUsers,
  FaEye,
  FaArrowRight,
  FaShieldAlt,
} from 'react-icons/fa';
import { IoEyeOff } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { signInWithEmailAndPassword } from 'firebase/auth';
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
  <aside className="pm-auth-visual">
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
      <span className="pm-auth-visual-eyebrow"><FaPaw /> WELCOME TO PAWMART</span>
      <h2>Every little paw deserves a world of care.</h2>
      <p>
        Find trusted pet-care guidance, connect with caring people and make
        every day a little better for your furry family.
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
        <strong>Care starts with connection</strong>
        <small>A friendlier place for pet parents.</small>
      </span>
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

  const loginUser = async (userEmail, password) => {
    setSubmitting(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, userEmail, password);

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
    const userEmail = form.elements.email.value.trim();
    const password = form.elements.password.value;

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

      // Keep the existing Google-user sync behaviour without sending a role.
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
    <main className={`pm-auth-page ${isDark ? 'pm-auth-dark' : 'pm-auth-light'}`}>
      <div className="pm-auth-orb pm-auth-orb-one" />
      <div className="pm-auth-orb pm-auth-orb-two" />
      <div className="pm-auth-orb pm-auth-orb-three" />

      <div className="pm-auth-shell pm-auth-login-shell">
        <section className="pm-auth-form-panel">
          <Link to="/" className="pm-auth-brand" aria-label="PawMart home">
            <span className="pm-auth-brand-mark"><FaPaw /></span>
            <span className="pm-auth-brand-copy">
              <strong>PawMart</strong>
              <small>Pet Care & Adoption Platform</small>
            </span>
          </Link>

          <div className="pm-auth-heading">
            <span className="pm-auth-kicker"><FaPaw /> YOUR PET-CARE JOURNEY</span>
            <h1>Welcome <span>back.</span></h1>
            <p>Log in to your PawMart account and continue caring for your furry friends.</p>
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

          <div className="pm-auth-divider"><span>or continue with email</span></div>

          <form onSubmit={handleSubmit} className="pm-auth-form">
            <label className="pm-auth-field">
              <span className="pm-auth-label">Email address</span>
              <span className="pm-auth-input-wrap">
                <FaEnvelope className="pm-auth-input-icon" />
                <input
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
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
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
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
            </label>

            <div className="pm-auth-forgot-row">
              <button type="button" onClick={handleForget} className="pm-auth-text-button">
                Forgot password?
              </button>
            </div>

            <button type="submit" disabled={submitting} className="pm-auth-submit">
              <span>{submitting ? 'Signing you in…' : 'Log in to PawMart'}</span>
              {!submitting && <FaArrowRight />}
            </button>
          </form>

          <p className="pm-auth-switch">
            Don’t have an account? <Link to="/signup">Create an account</Link>
          </p>
          <p className="pm-auth-secure-note"><FaShieldAlt /> Your account is protected by secure sign-in.</p>
        </section>

        <AuthVisual />
      </div>
    </main>
  );
};

export default Login;
