import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import MyContainer from './MyContainer';
import logo from '../assets/logo.jpeg';
import { AuthContext } from '../Provider/AuthContext';
import { signOut } from 'firebase/auth';
import auth from '../firebase/firebase.config';
import { FaHome, FaPaw, FaShoppingBasket } from 'react-icons/fa';
import { IoIosContact } from 'react-icons/io';
import { SiMicrodotblog } from 'react-icons/si';
import {
  MdOutlineSupportAgent,
  MdPrivacyTip,
  MdDashboard,
  MdOutlineLightMode,
  MdDarkMode,
} from 'react-icons/md';
import { TbLogout } from 'react-icons/tb';
import { CiLogin } from 'react-icons/ci';
import { FiMenu, FiX, FiChevronDown, FiInfo, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../Provider/CartProvider';
import './CartBadge.css';

// Keep the existing navigation UI and styling; only the destinations/order change.
const navItems = [
  { to: '/', label: 'Home', icon: FaHome, end: true },
  { to: '/adopt', label: 'Adopt', icon: FaPaw },
  { to: '/food-accessories', label: 'Food & Accessories', icon: FaShoppingBasket },
  { to: '/about', label: 'About', icon: FiInfo },
  { to: '/contact', label: 'Contact', icon: IoIosContact },
];

const moreItems = [
  { to: '/blog', label: 'Blog', icon: SiMicrodotblog },
  { to: '/support', label: 'Support', icon: MdOutlineSupportAgent },
  { to: '/privacy', label: 'Privacy', icon: MdPrivacyTip },
];

const desktopLinkClass = ({ isActive }) =>
  `pm-nav-link ${isActive ? 'is-active' : ''}`;

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    document.body?.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [isDark, location.pathname]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      closeMobileMenu();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const renderLinks = (items, mobile = false) =>
    items.map(({ to, label, icon, end }) => (
      <NavLink
        key={to}
        to={to}
        end={end}
        onClick={closeMobileMenu}
        className={({ isActive }) =>
          mobile
            ? `pm-mobile-link ${isActive ? 'is-active' : ''}`
            : desktopLinkClass({ isActive })
        }
      >
        {React.createElement(icon, { 'aria-hidden': true })}
        <span>{label}</span>
      </NavLink>
    ));

  return (
    <header className="pm-navbar-wrap">
      <MyContainer className="pm-navbar-glass">
        <div className="pm-navbar-brand-area">
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="pm-icon-button pm-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="pm-mobile-navigation"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>

          <Link to="/" onClick={closeMobileMenu} className="pm-brand-link">
            <span className="pm-brand-mark">
              <img src={logo} alt="PawMart" />
            </span>
            <span className="pm-brand-copy">
              <span className="pm-brand-name">PawMart<span className="pm-brand-dot">.</span></span>
              <span className="pm-brand-tagline">PET CARE · COMMUNITY · WELLNESS</span>
            </span>
          </Link>
        </div>

        <nav aria-label="Main navigation" className="pm-desktop-nav">
          {renderLinks(navItems)}
          <div className="pm-nav-more" tabIndex={0}>
            <span className="pm-nav-more-label">More <FiChevronDown /></span>
            <div className="pm-nav-dropdown">{renderLinks(moreItems)}</div>
          </div>
        </nav>

        <div className="pm-navbar-actions">
          <NavLink
            to="/cart"
            onClick={closeMobileMenu}
            className={({ isActive }) => `pm-cart-nav-link ${isActive ? 'is-active' : ''}`}
            aria-label={`Open cart, ${itemCount} items`}
            title="Shopping cart and adoption list"
          >
            <FiShoppingCart aria-hidden="true" />
            {itemCount > 0 && <span className="pm-cart-count">{itemCount > 99 ? '99+' : itemCount}</span>}
          </NavLink>
          <button
            type="button"
            onClick={() => setIsDark((value) => !value)}
            className="pm-icon-button pm-theme-toggle"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <MdOutlineLightMode size={20} /> : <MdDarkMode size={20} />}
          </button>

          {user && (
            <Link to="/dashboard" className="pm-dashboard-button">
              <MdDashboard size={18} />
              <span>Dashboard</span>
            </Link>
          )}

          {user ? (
            <div className="pm-auth-actions">
              <Link to="/myProfile" className="pm-avatar-link" aria-label="My profile">
                <img
                  src={user.photoURL || logo}
                  onError={(event) => { event.currentTarget.src = logo; }}
                  alt=""
                />
              </Link>
              <button type="button" onClick={handleSignOut} className="pm-login-button pm-logout-button">
                <TbLogout size={17} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="pm-login-button">
              <CiLogin size={19} />
              <span>Login</span>
            </Link>
          )}
        </div>

        {mobileOpen && (
          <div id="pm-mobile-navigation" className="pm-mobile-panel">
            <nav aria-label="Mobile navigation" className="pm-mobile-nav">
              <NavLink to="/cart" onClick={closeMobileMenu} className={({ isActive }) => `pm-mobile-link pm-mobile-cart-link ${isActive ? 'is-active' : ''}`}>
                <span className="pm-cart-mobile-label"><FiShoppingCart /> <span>Cart & adoption list</span></span>
                {itemCount > 0 && <span className="pm-cart-mobile-count">{itemCount > 99 ? '99+' : itemCount}</span>}
              </NavLink>
              {renderLinks(navItems, true)}
              <div className="pm-mobile-more-label">More</div>
              {renderLinks(moreItems, true)}
              {user && (
                <Link to="/dashboard" onClick={closeMobileMenu} className="pm-mobile-link pm-mobile-dashboard">
                  <MdDashboard /> <span>Dashboard</span>
                </Link>
              )}
              {user && (
                <Link to="/myProfile" onClick={closeMobileMenu} className="pm-mobile-link">
                  <img src={user.photoURL || logo} alt="" /> <span>My Profile</span>
                </Link>
              )}
              {user && (
                <button type="button" onClick={handleSignOut} className="pm-mobile-link pm-mobile-logout">
                  <TbLogout /> <span>Logout</span>
                </button>
              )}
            </nav>
          </div>
        )}
      </MyContainer>
    </header>
  );
};

export default Navbar;
