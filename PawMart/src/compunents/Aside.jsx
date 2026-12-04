import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthContext';
import {
  FiArrowLeft,
  FiBox,
  FiHome,
  FiLayout,
  FiList,
  FiMenu,
  FiPlus,
  FiShoppingBag,
  FiShoppingCart,
  FiShield,
  FiUser,
  FiUsers,
  FiX,
} from 'react-icons/fi';

const Aside = () => {
  const { role, user } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const isAdmin = role === 'admin';
  const displayName = user?.displayName || user?.name || user?.email?.split('@')[0] || (isAdmin ? 'Administrator' : 'Pet parent');
  const avatar = user?.photoURL || user?.photoUrl;

  const linkClasses = ({ isActive }) => `pm-dashboard-nav-link${isActive ? ' is-active' : ''}`;
  const closeMenu = () => setIsOpen(false);

  const navLink = (to, label, Icon, end = false) => (
    <NavLink key={to} to={to} end={end} onClick={closeMenu} className={linkClasses}>
      <span className="pm-dashboard-nav-icon"><Icon /></span>
      <span>{label}</span>
      <span className="pm-dashboard-nav-active-mark" aria-hidden="true" />
    </NavLink>
  );

  return (
    <>
      <button type="button" className="pm-dashboard-mobile-toggle" onClick={() => setIsOpen((current) => !current)} aria-label={isOpen ? 'Close dashboard navigation' : 'Open dashboard navigation'} aria-expanded={isOpen}>
        {isOpen ? <FiX /> : <FiMenu />}
      </button>
      {isOpen && <button type="button" className="pm-dashboard-sidebar-backdrop" onClick={closeMenu} aria-label="Close navigation" />}

      <aside className={`pm-dashboard-sidebar${isOpen ? ' is-open' : ''}`}>
        <Link to="/dashboard" className="pm-dashboard-brand" onClick={closeMenu}>
          <span className="pm-dashboard-brand-mark"><FiShield /></span>
          <span className="pm-dashboard-brand-copy"><strong>PawMart<span>.</span></strong><small>CARE · COMMUNITY · WELLNESS</small></span>
        </Link>

        <div className="pm-dashboard-sidebar-label">WORKSPACE</div>
        <nav className="pm-dashboard-nav" aria-label="Dashboard navigation">
          {navLink('/dashboard', 'Overview', FiLayout, true)}
          {navLink('/dashboard/myProfile', 'My Profile', FiUser)}

          {isAdmin ? (
            <>
              <div className="pm-dashboard-sidebar-label pm-dashboard-sidebar-label-spaced">ADMINISTRATION</div>
              {navLink('/dashboard/manage-services', 'Manage Listings', FiBox)}
              {navLink('/dashboard/manage-users', 'Manage Users', FiUsers)}
              {navLink('/dashboard/all-orders', 'All Orders', FiShoppingCart)}
            </>
          ) : (
            <>
              <div className="pm-dashboard-sidebar-label pm-dashboard-sidebar-label-spaced">MY PAWMART</div>
              {navLink('/dashboard/mylisting', 'My Listings', FiList)}
              {navLink('/dashboard/add-listing', 'Add Listing', FiPlus)}
              {navLink('/dashboard/myorders', 'My Orders', FiShoppingBag)}
            </>
          )}
        </nav>

        <div className="pm-dashboard-sidebar-bottom">
          <div className="pm-dashboard-user-card">
            <span className="pm-dashboard-user-avatar">{avatar ? <img src={avatar} alt="" /> : displayName.charAt(0).toUpperCase()}</span>
            <span className="pm-dashboard-user-copy"><strong>{displayName}</strong><small>{isAdmin ? 'Administrator' : 'Customer account'}</small></span>
            <span className="pm-dashboard-user-status" title="Signed in" />
          </div>
          <Link to="/" className="pm-dashboard-home-link" onClick={closeMenu}><FiArrowLeft /> Back to website <FiHome className="pm-dashboard-home-icon" /></Link>
        </div>
      </aside>
    </>
  );
};

export default Aside;
