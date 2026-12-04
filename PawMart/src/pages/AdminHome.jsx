import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FiActivity,
  FiArrowRight,
  FiArrowUpRight,
  FiBox,
  FiCheckCircle,
  FiPlus,
  FiSend,
  FiShield,
  FiShoppingCart,
  FiUsers,
} from 'react-icons/fi';
import { AuthContext } from '../Provider/AuthContext';

const API_BASE_URL = 'https://pawmart-backend-tav8.onrender.com';

const initialFeeds = [
  { id: 1, title: 'New Pet Food Arrived', description: 'We just added premium dog food with vitamins and minerals for your pets.' },
  { id: 2, title: 'Weekend Discount', description: 'Get 10% off on all pet accessories this weekend only. Hurry up!' },
  { id: 3, title: 'Pet Care Tips', description: 'Learn how to groom your pet effectively and keep them healthy.' },
  { id: 4, title: 'Cat Toys Collection', description: 'New playful cat toys are now in the PawMart collection.' },
  { id: 5, title: 'Dog Grooming Workshop', description: 'Join our weekend workshop to learn professional grooming tips.' },
  { id: 6, title: 'Pet Vaccination Camp', description: 'A reminder to keep your pets protected with regular vaccination.' },
  { id: 7, title: 'Summer Pet Care Tips', description: 'Keep your pets cool and hydrated during warmer days.' },
  { id: 8, title: 'Aquarium Accessories', description: 'Explore accessories for aquatic pet lovers.' },
  { id: 9, title: 'New Bird Feed Arrived', description: 'Discover balanced food options for your birds.' },
  { id: 10, title: 'Pet Photography Contest', description: 'Share adorable moments of your pets with the community.' },
];

const DashboardTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="pm-dash-tooltip">
      <strong>{label}</strong>
      {payload.map((entry) => (
        <div className="pm-dash-tooltip-line" key={entry.dataKey}>
          <span className="pm-dash-tooltip-dot" style={{ background: entry.color || entry.fill }} />
          <span>{entry.name || entry.dataKey}</span><b>{entry.value}</b>
        </div>
      ))}
    </div>
  );
};

const AdminStat = ({ icon, label, value, detail, tone, to }) => (
  <Link to={to} className="pm-dash-stat-card pm-dash-glass-card">
    <div className={`pm-dash-stat-icon ${tone || ''}`}>{React.createElement(icon)}</div>
    <div className="pm-dash-stat-copy"><span className="pm-dash-stat-label">{label}</span><strong>{value}</strong><span className="pm-dash-stat-detail">{detail}</span></div>
    <span className="pm-dash-stat-arrow" aria-hidden="true"><FiArrowUpRight /></span>
  </Link>
);

const AdminHome = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ users: 0, services: 0, orders: 0 });
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState('');
  const [feeds, setFeeds] = useState(initialFeeds);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const loadStats = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/stats`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Stats request failed (${response.status})`);
        const data = await response.json();
        if (controller.signal.aborted) return;
        setStats({
          users: Number(data?.usersCount) || 0,
          services: Number(data?.servicesCount) || 0,
          orders: Number(data?.ordersCount) || 0,
        });
        setStatsError('');
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Admin dashboard statistics could not be loaded:', error);
          setStatsError('Platform statistics are temporarily unavailable.');
        }
      } finally {
        if (!controller.signal.aborted) setStatsLoading(false);
      }
    };
    loadStats();
    return () => controller.abort();
  }, []);

  const chartData = useMemo(() => ([
    { name: 'Users', value: stats.users },
    { name: 'Listings', value: stats.services },
    { name: 'Orders', value: stats.orders },
  ]), [stats]);

  const handleAddFeed = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get('title') || '').trim();
    const description = String(formData.get('description') || '').trim();
    if (!title || !description) return;

    setFeeds((current) => [
      { id: Date.now(), title, description },
      ...current,
    ].slice(0, 10));
    event.currentTarget.reset();
    setShowForm(false);
  };

  const displayName = user?.displayName || user?.name || user?.email?.split('@')[0] || 'Admin';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const chartColors = ['#65c58c', '#a9cea0', '#d6b86e'];

  return (
    <div className="pm-customer-dashboard pm-admin-dashboard">
      <section className="pm-dash-welcome pm-dash-glass-card pm-admin-welcome">
        <div className="pm-dash-welcome-content">
          <span className="pm-dash-eyebrow"><span className="pm-dash-live-dot" /> PAWMART CONTROL ROOM</span>
          <p className="pm-dash-date"><FiActivity /> {today}</p>
          <h1>Welcome, <span>{displayName}.</span></h1>
          <p className="pm-dash-welcome-description">A clear view of your community, marketplace and platform activity.</p>
          <div className="pm-dash-welcome-actions">
            <Link to="/dashboard/manage-services" className="pm-dash-primary-button"><FiBox /> Manage listings</Link>
            <Link to="/dashboard/manage-users" className="pm-dash-secondary-button"><FiUsers /> Manage users</Link>
          </div>
        </div>
        <div className="pm-dash-welcome-art" aria-hidden="true">
          <div className="pm-dash-art-orbit pm-dash-art-orbit-one" /><div className="pm-dash-art-orbit pm-dash-art-orbit-two" />
          <div className="pm-dash-art-paw"><FiShield /></div>
          <div className="pm-dash-art-note pm-dash-art-note-top"><FiCheckCircle /><span>Platform care</span></div>
          <div className="pm-dash-art-note pm-dash-art-note-bottom"><FiActivity /><span>Everything in view</span></div>
        </div>
      </section>

      <section className="pm-dash-section-block">
        <div className="pm-dash-section-heading"><div><span className="pm-dash-section-kicker">PLATFORM SNAPSHOT</span><h2>Overview at a glance</h2></div><span className="pm-dash-section-note">Live counts from the PawMart backend</span></div>
        <div className="pm-dash-stats-grid pm-admin-stats-grid">
          <AdminStat icon={FiUsers} label="Total users" value={statsLoading ? '—' : stats.users.toLocaleString('en-US')} detail="Registered community members" tone="mint" to="/dashboard/manage-users" />
          <AdminStat icon={FiBox} label="Total listings" value={statsLoading ? '—' : stats.services.toLocaleString('en-US')} detail="Pets, food and accessories" tone="sage" to="/dashboard/manage-services" />
          <AdminStat icon={FiShoppingCart} label="Total orders" value={statsLoading ? '—' : stats.orders.toLocaleString('en-US')} detail="Marketplace order records" tone="gold" to="/dashboard/all-orders" />
        </div>
        {statsError && <p className="pm-dash-data-notice" role="status">{statsError}</p>}
      </section>

      <section className="pm-dash-charts-grid">
        <article className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-panel-heading"><div><span className="pm-dash-section-kicker">PLATFORM BREAKDOWN</span><h3>Community distribution</h3></div><span className="pm-dash-panel-icon"><FiUsers /></span></div>
          {statsLoading ? <div className="pm-dash-chart-loading">Loading platform data…</div> : stats.users + stats.services + stats.orders > 0 ? (
            <div className="pm-dash-chart-area pm-dash-category-chart">
              <div className="pm-dash-pie-wrap">
                <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartData} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={4} stroke="none">{chartData.map((item, index) => <Cell key={item.name} fill={chartColors[index]} />)}</Pie><Tooltip content={<DashboardTooltip />} /></PieChart></ResponsiveContainer>
                <div className="pm-dash-pie-total"><strong>{(stats.users + stats.services + stats.orders).toLocaleString('en-US')}</strong><span>records</span></div>
              </div>
              <div className="pm-dash-legend-list">{chartData.map((item, index) => <div className="pm-dash-legend-item" key={item.name}><span className="pm-dash-legend-dot" style={{ background: chartColors[index] }} /><span>{item.name}</span><strong>{item.value.toLocaleString('en-US')}</strong></div>)}</div>
            </div>
          ) : <div className="pm-dash-empty-chart"><span className="pm-dash-empty-chart-icon"><FiActivity /></span><strong>No platform activity to chart</strong><p>Counts will appear here as records are added.</p></div>}
          <Link to="/dashboard/manage-services" className="pm-dash-panel-footer">Review marketplace listings <FiArrowRight /></Link>
        </article>

        <article className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-panel-heading"><div><span className="pm-dash-section-kicker">RESOURCE COUNTS</span><h3>Platform resources</h3></div><span className="pm-dash-panel-icon"><FiActivity /></span></div>
          {statsLoading ? <div className="pm-dash-chart-loading">Loading platform data…</div> : (
            <div className="pm-dash-chart-area">
              <ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{ top: 15, right: 8, left: -18, bottom: 0 }}><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--dash-chart-grid)" /><XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'var(--dash-chart-label)', fontSize: 11 }} /><YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: 'var(--dash-chart-label)', fontSize: 11 }} /><Tooltip content={<DashboardTooltip />} /><Bar dataKey="value" name="Records" radius={[8, 8, 0, 0]}>{chartData.map((item, index) => <Cell key={item.name} fill={chartColors[index]} />)}</Bar></BarChart></ResponsiveContainer>
            </div>
          )}
          <Link to="/dashboard/all-orders" className="pm-dash-panel-footer">Review all orders <FiArrowRight /></Link>
        </article>
      </section>

      <section className="pm-dash-section-block">
        <div className="pm-dash-section-heading"><div><span className="pm-dash-section-kicker">ADMIN SHORTCUTS</span><h2>Manage PawMart</h2></div><span className="pm-dash-section-note">Essential tools for your daily workflow</span></div>
        <div className="pm-dash-quick-grid pm-admin-quick-grid">
          <Link to="/dashboard/manage-services" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiBox /></span><span><strong>Manage listings</strong><small>Review and update services</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
          <Link to="/dashboard/manage-users" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiUsers /></span><span><strong>Manage users</strong><small>Review registered accounts</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
          <Link to="/dashboard/all-orders" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiShoppingCart /></span><span><strong>All orders</strong><small>Review marketplace orders</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
          <Link to="/dashboard/myProfile" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiShield /></span><span><strong>Admin profile</strong><small>View your account details</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
        </div>
      </section>

      <section className="pm-dash-section-block pm-admin-feed-section">
        <div className="pm-dash-section-heading"><div><span className="pm-dash-section-kicker">COMMUNITY UPDATES</span><h2>Customer news feed</h2><p className="pm-dash-heading-description">Prepare useful announcements and pet-care updates for your community.</p></div><button type="button" onClick={() => setShowForm((current) => !current)} className="pm-dash-primary-button"><FiPlus /> {showForm ? 'Close form' : 'Add customer feed'}</button></div>

        {showForm && (
          <form onSubmit={handleAddFeed} className="pm-dash-feed-form pm-dash-glass-card">
            <div className="pm-dash-feed-form-heading"><span className="pm-dash-panel-icon"><FiSend /></span><div><strong>Create a community update</strong><small>This update is kept in this dashboard session.</small></div></div>
            <label className="pm-dash-form-field"><span>Feed title</span><input name="title" placeholder="e.g. Weekend pet-care event" required maxLength={80} /></label>
            <label className="pm-dash-form-field"><span>Description</span><textarea name="description" placeholder="Write a short update for PawMart customers…" required maxLength={300} rows={3} /></label>
            <div className="pm-dash-form-actions"><button type="button" className="pm-dash-secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="pm-dash-primary-button"><FiSend /> Publish update</button></div>
          </form>
        )}

        <div className="pm-dash-feed-grid">
          {feeds.map((feed, index) => (
            <article className="pm-dash-feed-card pm-dash-glass-card" key={feed.id}>
              <div className="pm-dash-feed-icon"><FiActivity /></div>
              <span className="pm-dash-feed-number">UPDATE {String(index + 1).padStart(2, '0')}</span>
              <h3>{feed.title}</h3>
              <p>{feed.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="pm-dash-footer-note"><FiShield /> Thoughtful tools for a well-cared-for PawMart community.</footer>
    </div>
  );
};

export default AdminHome;
