import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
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
  FiArrowRight,
  FiArrowUpRight,
  FiBox,
  FiCalendar,
  FiCheckCircle,
  FiHeart,
  FiPackage,
  FiPlus,
  FiShoppingBag,
  FiShoppingCart,
  FiTrendingUp,
} from 'react-icons/fi';
import { AuthContext } from '../Provider/AuthContext';

const API_BASE_URL = 'https://pawmart-backend-tav8.onrender.com';

const petNews = [
  {
    id: 1,
    title: 'Pet Adoption Event',
    description: 'Join a caring community and learn how to welcome a pet into your home.',
    image: 'https://www.southernliving.com/thmb/TLrw5el9U5fRlimcx41XRGRwY94=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AnnualMarsPetAdoptionWeekend20231-3619369bfdda4cf793e71ceb1009df64.jpg',
  },
  {
    id: 2,
    title: 'Vaccination Camp',
    description: 'Keep your companion protected with regular preventive care.',
    image: 'https://arunachaltimes.in/wp-content/uploads/2025/01/Vaccination-camp-for-pets-held.webp',
  },
  {
    id: 3,
    title: 'Pet Care Tips',
    description: 'Explore practical ideas for nutrition, comfort and everyday wellbeing.',
    image: 'https://images.squarespace-cdn.com/content/v1/611b3a86fb6a226aadffcf79/d153ca4b-9a77-4dc0-bcd7-beed1b439073/10+Affordable+Pet+Care.png',
  },
  {
    id: 4,
    title: 'New Pet Products',
    description: 'Discover useful essentials, enrichment toys and accessories.',
    image: 'https://www.petfoodprocessing.net/ext/resources/PFP-Images/Articles-20/WoofWell.jpg',
  },
  {
    id: 5,
    title: 'Pet Grooming Workshop',
    description: 'Learn simple grooming habits that help pets feel their best.',
    image: 'https://www.absolutelyanimals.biz/wp-content/uploads/2019/03/IMG_3044-1024x768.jpeg',
  },
  {
    id: 6,
    title: 'Pet Health Awareness',
    description: 'Build a healthy routine with regular checkups and thoughtful care.',
    image: 'https://www.hindustantimes.com/ht-img/img/2024/03/11/1600x900/dog_check_up_1710139332293_1710139347446.jpg',
  },
];

const numberValue = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatMoney = (value) =>
  `$${numberValue(value).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

const safeDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const DashboardTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="pm-dash-tooltip">
      <strong>{label}</strong>
      {payload.map((entry) => (
        <div className="pm-dash-tooltip-line" key={entry.dataKey}>
          <span className="pm-dash-tooltip-dot" style={{ background: entry.color || entry.fill }} />
          <span>{entry.name || entry.dataKey}</span>
          <b>{entry.value}</b>
        </div>
      ))}
    </div>
  );
};

const StatCard = ({ icon, label, value, detail, tone, to }) => {
  const content = (
    <>
      <div className={`pm-dash-stat-icon ${tone || ''}`}>{React.createElement(icon)}</div>
      <div className="pm-dash-stat-copy">
        <span className="pm-dash-stat-label">{label}</span>
        <strong>{value}</strong>
        <span className="pm-dash-stat-detail">{detail}</span>
      </div>
      <span className="pm-dash-stat-arrow" aria-hidden="true"><FiArrowUpRight /></span>
    </>
  );

  return to ? (
    <Link to={to} className="pm-dash-stat-card pm-dash-glass-card">{content}</Link>
  ) : (
    <div className="pm-dash-stat-card pm-dash-glass-card">{content}</div>
  );
};

const EmptyChart = ({ title, description, action, to }) => (
  <div className="pm-dash-empty-chart">
    <span className="pm-dash-empty-chart-icon"><FiTrendingUp /></span>
    <strong>{title}</strong>
    <p>{description}</p>
    {action && to && <Link to={to} className="pm-dash-inline-link">{action} <FiArrowRight /></Link>}
  </div>
);

const CustomerHome = () => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [myListings, setMyListings] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadMessage, setLoadMessage] = useState('');

  useEffect(() => {
    if (!user?.email) return undefined;

    const controller = new AbortController();
    const loadDashboardData = async () => {
      setLoading(true);
      setLoadMessage('');

      const [listingResult, orderResult] = await Promise.allSettled([
        fetch(`${API_BASE_URL}/myservices?email=${encodeURIComponent(user.email)}`, {
          signal: controller.signal,
        }).then(async (response) => {
          if (!response.ok) throw new Error(`Listings request failed (${response.status})`);
          return response.json();
        }),
        fetch(`${API_BASE_URL}/orders`, { signal: controller.signal }).then(async (response) => {
          if (!response.ok) throw new Error(`Orders request failed (${response.status})`);
          return response.json();
        }),
      ]);

      if (controller.signal.aborted) return;

      if (listingResult.status === 'fulfilled') {
        setMyListings(Array.isArray(listingResult.value) ? listingResult.value : []);
      } else {
        setMyListings([]);
        setLoadMessage('Some listing information could not be loaded.');
        console.error('Customer listings could not be loaded:', listingResult.reason);
      }

      if (orderResult.status === 'fulfilled') {
        const records = Array.isArray(orderResult.value) ? orderResult.value : [];
        setMyOrders(records.filter((order) =>
          String(order?.buyerEmail || '').toLowerCase() === user.email.toLowerCase()
        ));
      } else {
        setMyOrders([]);
        setLoadMessage((current) => current || 'Some order information could not be loaded.');
        console.error('Customer orders could not be loaded:', orderResult.reason);
      }

      setLoading(false);
    };

    loadDashboardData();
    return () => controller.abort();
  }, [user?.email]);

  const listingData = useMemo(() => {
    const counts = myListings.reduce((accumulator, item) => {
      const category = String(item?.category || 'Other').trim() || 'Other';
      accumulator[category] = (accumulator[category] || 0) + 1;
      return accumulator;
    }, {});
    return Object.entries(counts).map(([category, count]) => ({ category, count }));
  }, [myListings]);

  const ordersData = useMemo(() => {
    const counts = new Map();
    myOrders.forEach((order) => {
      const date = safeDate(order?.date);
      if (!date) return;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      const current = counts.get(key) || { month: label, orders: 0 };
      current.orders += 1;
      counts.set(key, current);
    });
    return [...counts.entries()].sort(([first], [second]) => first.localeCompare(second)).map(([, value]) => value);
  }, [myOrders]);

  const totalSpend = useMemo(() => myOrders.reduce((total, order) => (
    total + numberValue(order?.price) * Math.max(1, numberValue(order?.quantity) || 1)
  ), 0), [myOrders]);

  const recentOrders = useMemo(() => [...myOrders]
    .sort((first, second) => (safeDate(second?.date)?.getTime() || 0) - (safeDate(first?.date)?.getTime() || 0))
    .slice(0, 4), [myOrders]);

  const recentListings = useMemo(() => [...myListings].slice(-4).reverse(), [myListings]);
  const displayName = user?.displayName || user?.name || user?.email?.split('@')[0] || 'Pet Parent';
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
  const statPalette = ['#6fcf97', '#b8d8a6', '#d8b86a', '#8bc9bc', '#a5c8a4'];

  if (!user?.email) {
    return (
      <div className="pm-customer-dashboard">
        <section className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-empty-chart" role="status">
            <span className="pm-dash-empty-chart-icon"><FiHeart /></span>
            <strong>{authLoading ? 'Checking your account…' : 'Sign in to view your dashboard'}</strong>
            <p>{authLoading ? 'Your PawMart workspace is being prepared.' : 'Please sign in to see your listings, orders and activity.'}</p>
            {!authLoading && <Link to="/login" className="pm-dash-primary-button">Sign in <FiArrowRight /></Link>}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pm-customer-dashboard">
      <section className="pm-dash-welcome pm-dash-glass-card">
        <div className="pm-dash-welcome-content">
          <span className="pm-dash-eyebrow"><span className="pm-dash-live-dot" /> YOUR PAWMART SPACE</span>
          <p className="pm-dash-date"><FiCalendar /> {today}</p>
          <h1>Welcome back, <span>{displayName}.</span></h1>
          <p className="pm-dash-welcome-description">
            Your pet-care journey, listings and orders—all together in one calm place.
          </p>
          <div className="pm-dash-welcome-actions">
            <Link to="/dashboard/add-listing" className="pm-dash-primary-button"><FiPlus /> Add a listing</Link>
            <Link to="/dashboard/myorders" className="pm-dash-secondary-button"><FiShoppingBag /> View my orders</Link>
          </div>
        </div>
        <div className="pm-dash-welcome-art" aria-hidden="true">
          <div className="pm-dash-art-orbit pm-dash-art-orbit-one" />
          <div className="pm-dash-art-orbit pm-dash-art-orbit-two" />
          <div className="pm-dash-art-paw"><span>🐾</span></div>
          <div className="pm-dash-art-note pm-dash-art-note-top"><FiHeart /><span>Care first</span></div>
          <div className="pm-dash-art-note pm-dash-art-note-bottom"><FiCheckCircle /><span>One happy paw at a time</span></div>
        </div>
      </section>

      <section className="pm-dash-section-block">
        <div className="pm-dash-section-heading">
          <div>
            <span className="pm-dash-section-kicker">AT A GLANCE</span>
            <h2>Your overview</h2>
          </div>
          <span className="pm-dash-section-note">A live snapshot of your PawMart activity</span>
        </div>

        <div className="pm-dash-stats-grid">
          <StatCard icon={FiPackage} label="My listings" value={loading ? '—' : myListings.length} detail="Items you have shared" tone="mint" to="/dashboard/mylisting" />
          <StatCard icon={FiShoppingCart} label="Orders placed" value={loading ? '—' : myOrders.length} detail="Your order history" tone="sage" to="/dashboard/myorders" />
          <StatCard icon={FiTrendingUp} label="Total order value" value={loading ? '—' : formatMoney(totalSpend)} detail="Based on your order records" tone="gold" to="/dashboard/myorders" />
          <StatCard icon={FiBox} label="Listing categories" value={loading ? '—' : listingData.length} detail="Different categories used" tone="forest" to="/dashboard/mylisting" />
        </div>
        {loadMessage && <p className="pm-dash-data-notice" role="status">{loadMessage}</p>}
      </section>

      <section className="pm-dash-charts-grid">
        <article className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-panel-heading">
            <div><span className="pm-dash-section-kicker">YOUR COLLECTION</span><h3>Listings by category</h3></div>
            <span className="pm-dash-panel-icon"><FiPackage /></span>
          </div>
          {loading ? <div className="pm-dash-chart-loading">Loading your listings…</div> : listingData.length ? (
            <div className="pm-dash-chart-area pm-dash-category-chart">
              <div className="pm-dash-pie-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={listingData} dataKey="count" nameKey="category" innerRadius="62%" outerRadius="88%" paddingAngle={4} stroke="none">
                      {listingData.map((item, index) => <Cell key={item.category} fill={statPalette[index % statPalette.length]} />)}
                    </Pie>
                    <Tooltip content={<DashboardTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pm-dash-pie-total"><strong>{myListings.length}</strong><span>listings</span></div>
              </div>
              <div className="pm-dash-legend-list">
                {listingData.map((item, index) => (
                  <div className="pm-dash-legend-item" key={item.category}>
                    <span className="pm-dash-legend-dot" style={{ background: statPalette[index % statPalette.length] }} />
                    <span>{item.category}</span><strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <EmptyChart title="Your collection starts here" description="Add your first listing and its category breakdown will appear here." action="Add a listing" to="/dashboard/add-listing" />
          )}
          <Link to="/dashboard/mylisting" className="pm-dash-panel-footer">Manage my listings <FiArrowRight /></Link>
        </article>

        <article className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-panel-heading">
            <div><span className="pm-dash-section-kicker">ORDER ACTIVITY</span><h3>Orders over time</h3></div>
            <span className="pm-dash-panel-icon"><FiShoppingCart /></span>
          </div>
          {loading ? <div className="pm-dash-chart-loading">Loading your orders…</div> : ordersData.length ? (
            <div className="pm-dash-chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ordersData} margin={{ top: 12, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pmOrdersGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#65c58c" stopOpacity={0.38} />
                      <stop offset="95%" stopColor="#65c58c" stopOpacity={0.015} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--dash-chart-grid)" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: 'var(--dash-chart-label)', fontSize: 11 }} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: 'var(--dash-chart-label)', fontSize: 11 }} />
                  <Tooltip content={<DashboardTooltip />} />
                  <Area type="monotone" dataKey="orders" name="Orders" stroke="#58bd83" strokeWidth={3} fill="url(#pmOrdersGradient)" activeDot={{ r: 5, fill: '#a5e8b9', stroke: '#2f8b58', strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyChart title="No orders to chart yet" description="When you place an order, your monthly activity will be displayed here." action="View products" to="/" />
          )}
          <Link to="/dashboard/myorders" className="pm-dash-panel-footer">View my orders <FiArrowRight /></Link>
        </article>
      </section>

      <section className="pm-dash-section-block">
        <div className="pm-dash-section-heading">
          <div><span className="pm-dash-section-kicker">QUICK ACCESS</span><h2>Make yourself at home</h2></div>
          <span className="pm-dash-section-note">The pages you use most, one click away</span>
        </div>
        <div className="pm-dash-quick-grid">
          <Link to="/dashboard/add-listing" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiPlus /></span><span><strong>Add a listing</strong><small>Share a pet or product</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
          <Link to="/dashboard/mylisting" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiPackage /></span><span><strong>My listings</strong><small>Update your collection</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
          <Link to="/dashboard/myorders" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiShoppingBag /></span><span><strong>Order history</strong><small>Review your purchases</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
          <Link to="/dashboard/myProfile" className="pm-dash-quick-card pm-dash-glass-card"><span className="pm-dash-quick-icon"><FiHeart /></span><span><strong>My profile</strong><small>Keep your details current</small></span><FiArrowUpRight className="pm-dash-quick-arrow" /></Link>
        </div>
      </section>

      <section className="pm-dash-activity-grid">
        <article className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-panel-heading">
            <div><span className="pm-dash-section-kicker">LATEST PURCHASES</span><h3>Recent orders</h3></div>
            <Link to="/dashboard/myorders" className="pm-dash-text-link">See all <FiArrowUpRight /></Link>
          </div>
          {loading ? <div className="pm-dash-list-empty">Loading recent orders…</div> : recentOrders.length ? (
            <div className="pm-dash-recent-list">
              {recentOrders.map((order, index) => {
                const date = safeDate(order?.date);
                return (
                  <div className="pm-dash-recent-row" key={order?._id || `${order?.productName}-${index}`}>
                    <span className="pm-dash-recent-icon"><FiShoppingBag /></span>
                    <div className="pm-dash-recent-copy"><strong>{order?.productName || 'PawMart order'}</strong><small>{date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date unavailable'} · Qty {numberValue(order?.quantity) || 1}</small></div>
                    <strong className="pm-dash-recent-value">{formatMoney(numberValue(order?.price) * (numberValue(order?.quantity) || 1))}</strong>
                  </div>
                );
              })}
            </div>
          ) : <div className="pm-dash-list-empty"><FiShoppingCart /><strong>No orders yet</strong><span>Your purchases will appear here.</span></div>}
        </article>

        <article className="pm-dash-panel pm-dash-glass-card">
          <div className="pm-dash-panel-heading">
            <div><span className="pm-dash-section-kicker">YOUR CONTRIBUTIONS</span><h3>Recently added listings</h3></div>
            <Link to="/dashboard/mylisting" className="pm-dash-text-link">See all <FiArrowUpRight /></Link>
          </div>
          {loading ? <div className="pm-dash-list-empty">Loading your listings…</div> : recentListings.length ? (
            <div className="pm-dash-recent-list">
              {recentListings.map((item, index) => (
                <div className="pm-dash-recent-row" key={item?._id || `${item?.name}-${index}`}>
                  <span className="pm-dash-listing-thumb">
                    {item?.image ? <img src={item.image} alt="" loading="lazy" /> : <FiPackage />}
                  </span>
                  <div className="pm-dash-recent-copy"><strong>{item?.name || 'Untitled listing'}</strong><small>{item?.category || 'Pet care'} · {item?.location || 'Location not set'}</small></div>
                  <strong className="pm-dash-recent-value">{formatMoney(item?.price)}</strong>
                </div>
              ))}
            </div>
          ) : <div className="pm-dash-list-empty"><FiPackage /><strong>No listings yet</strong><span>Add a listing to see it here.</span><Link to="/dashboard/add-listing" className="pm-dash-inline-link">Create your first listing <FiArrowRight /></Link></div>}
        </article>
      </section>

      <section className="pm-dash-section-block pm-dash-news-section">
        <div className="pm-dash-section-heading">
          <div><span className="pm-dash-section-kicker">PAWMART JOURNAL</span><h2>Ideas for happier, healthier pets</h2></div>
          <Link to="/blog" className="pm-dash-text-link">Explore the journal <FiArrowUpRight /></Link>
        </div>
        <div className="pm-dash-news-grid">
          {petNews.map((news) => (
            <article className="pm-dash-news-card pm-dash-glass-card" key={news.id}>
              <div className="pm-dash-news-image-wrap">
                <img src={news.image} alt={news.title} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('is-image-fallback'); }} />
                <span className="pm-dash-news-image-label">PET CARE GUIDE</span>
              </div>
              <div className="pm-dash-news-copy"><h3>{news.title}</h3><p>{news.description}</p><Link to="/blog" className="pm-dash-inline-link">Read more <FiArrowRight /></Link></div>
            </article>
          ))}
        </div>
      </section>

      <footer className="pm-dash-footer-note"><FiHeart /> Made for the people who make life better for every paw.</footer>
    </div>
  );
};

export default CustomerHome;
