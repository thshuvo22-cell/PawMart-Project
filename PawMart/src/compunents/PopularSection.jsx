import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import MyContainer from './MyContainer';
import {
  FaMapMarkerAlt,
  FaTag,
  FaArrowRight,
  FaPaw,
  FaSlidersH,
  FaTimes,
  FaCompass,
} from 'react-icons/fa';
import { MdOutlineAttachMoney } from 'react-icons/md';
import fallbackPetImage from '../assets/pawmart-cats-hero.webp';

const SERVICE_ENDPOINT = 'https://pawmarkt.vercel.app/services';

const PopularSection = () => {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isCurrentRequest = true;
    const controller = new AbortController();

    const loadServices = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ category, location });
        const response = await fetch(`${SERVICE_ENDPOINT}?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load services (${response.status})`);
        }

        const data = await response.json();
        if (isCurrentRequest) {
          setServices(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Popular services error:', error);
          if (isCurrentRequest) setServices([]);
        }
      } finally {
        if (isCurrentRequest) setLoading(false);
      }
    };

    loadServices();

    return () => {
      isCurrentRequest = false;
      controller.abort();
    };
  }, [category, location]);

  const clearFilters = () => {
    setCategory('');
    setLocation('');
  };

  const visibleServices = services.slice(0, 8);

  return (
    <section className="pm-discover-section relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pm-discover-orb pm-discover-orb-left" aria-hidden="true" />
      <div className="pm-discover-orb pm-discover-orb-right" aria-hidden="true" />
      <div className="pm-discover-grain" aria-hidden="true" />

      <MyContainer className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="pm-discover-heading">
          <div className="pm-discover-heading-copy">
            <div className="pm-discover-eyebrow">
              <span className="pm-discover-eyebrow-icon"><FaPaw /></span>
              <span>THE PAWMART COLLECTION</span>
            </div>
            <h2>
              Thoughtful finds for <span>happy paws.</span>
            </h2>
            <p>
              Explore trusted pets, everyday essentials and thoughtful care picks —
              all chosen to make life with your companion even better.
            </p>
          </div>

          <Link to="/petsSupplies" className="pm-discover-view-all">
            Explore all items <FaArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="pm-discover-filter-shell">
          <div className="pm-discover-filter-intro">
            <span className="pm-discover-filter-icon"><FaSlidersH /></span>
            <span>
              <strong>Find their next favourite</strong>
              <small>Filter the collection by category and location</small>
            </span>
          </div>

          <div className="pm-discover-filter-fields">
            <label className="pm-discover-field">
              <span>Category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                aria-label="Select service category"
              >
                <option value="">All services</option>
                <option value="Pets">Pets</option>
                <option value="Food">Pet food</option>
                <option value="Accessories">Accessories</option>
                <option value="Care Product">Pet care products</option>
              </select>
            </label>

            <label className="pm-discover-field">
              <span>Location</span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                aria-label="Select service location"
              >
                <option value="">All locations</option>
                <option value="Dhaka">Dhaka</option>
                <option value="Chattogram">Chattogram</option>
                <option value="Rajshahi">Rajshahi</option>
                <option value="Sylhet">Sylhet</option>
              </select>
            </label>
          </div>

          {(category || location) && (
            <button type="button" className="pm-discover-clear" onClick={clearFilters}>
              <FaTimes /> Clear filters
            </button>
          )}
        </div>

        <div className="pm-discover-results-bar">
          <div>
            <span className="pm-discover-results-kicker">DISCOVER SOMETHING GOOD</span>
            <p>
              {loading ? 'Finding lovely picks...' : `${Math.min(services.length, 8)} curated picks to explore`}
            </p>
          </div>
          <span className="pm-discover-results-note">
            <FaCompass /> Made for every kind of pet parent
          </span>
        </div>

        {loading ? (
          <div className="pm-discover-grid" aria-label="Loading services" aria-busy="true">
            {Array.from({ length: 8 }).map((_, index) => (
              <div className="pm-discover-skeleton" key={index}>
                <div className="pm-discover-skeleton-image" />
                <div className="pm-discover-skeleton-line pm-discover-skeleton-title" />
                <div className="pm-discover-skeleton-line" />
                <div className="pm-discover-skeleton-button" />
              </div>
            ))}
          </div>
        ) : visibleServices.length > 0 ? (
          <div className="pm-discover-grid">
            {visibleServices.map((service, index) => (
              <article
                key={service?._id || `${service?.name || 'service'}-${index}`}
                className="pm-discover-card"
                style={{ '--pm-card-order': index }}
              >
                <Link
                  to={`/details/${service?._id}`}
                  className="pm-discover-card-image-link"
                  aria-label={`View ${service?.name || 'pet care item'} details`}
                >
                  <div className="pm-discover-card-image-wrap">
                    <img
                      src={service?.image || fallbackPetImage}
                      alt={service?.name || 'Pet care item'}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackPetImage;
                      }}
                    />
                    <div className="pm-discover-card-image-shade" />
                    <span className="pm-discover-category-pill">
                      <FaTag /> {service?.category || 'Pet care'}
                    </span>
                    <span className="pm-discover-image-action" aria-hidden="true">
                      <FaArrowRight />
                    </span>
                    <span className="pm-discover-image-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                </Link>

                <div className="pm-discover-card-content">
                  <div className="pm-discover-card-title-row">
                    <div>
                      <span className="pm-discover-card-overline">PAWMART PICK</span>
                      <h3>{service?.name || 'Pet care essential'}</h3>
                    </div>
                    <span className="pm-discover-card-paw" aria-hidden="true"><FaPaw /></span>
                  </div>

                  <div className="pm-discover-card-meta">
                    <span className="pm-discover-price">
                      <small>PRICE</small>
                      <strong><MdOutlineAttachMoney /> {service?.price ?? 'Contact for price'}</strong>
                    </span>
                    <span className="pm-discover-location">
                      <FaMapMarkerAlt />
                      <span>{service?.location || 'Location not listed'}</span>
                    </span>
                  </div>

                  <Link to={`/details/${service?._id}`} className="pm-discover-details-link">
                    View details <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="pm-discover-empty">
            <span className="pm-discover-empty-icon"><FaPaw /></span>
            <span className="pm-discover-results-kicker">NOTHING HERE JUST YET</span>
            <h3>No matching items found</h3>
            <p>Try another category or location to discover more for your companion.</p>
            {(category || location) && (
              <button type="button" onClick={clearFilters} className="pm-discover-empty-button">
                Show all items <FaArrowRight />
              </button>
            )}
          </div>
        )}
      </MyContainer>

      <style>{`
        .pm-discover-section {
          --discover-ink: #f2f5ee;
          --discover-muted: rgb(231 238 226 / 66%);
          --discover-glass: rgb(239 247 235 / 7%);
          --discover-glass-strong: rgb(239 247 235 / 11%);
          --discover-border: rgb(231 242 226 / 15%);
          color: var(--discover-ink);
          background:
            radial-gradient(ellipse at 12% 6%, rgb(130 160 117 / 15%), transparent 32%),
            radial-gradient(ellipse at 88% 78%, rgb(90 124 91 / 15%), transparent 35%),
            linear-gradient(145deg, #121d16 0%, #1b2b20 48%, #142119 100%);
        }
        .pm-discover-orb { position:absolute; z-index:-1; width:390px; height:390px; border:1px solid rgb(231 242 226 / 8%); border-radius:50%; pointer-events:none; }
        .pm-discover-orb-left { top:120px; left:-270px; box-shadow:0 0 100px rgb(155 184 137 / 9%); }
        .pm-discover-orb-right { right:-285px; bottom:80px; width:500px; height:500px; }
        .pm-discover-grain { position:absolute; z-index:-1; inset:0; opacity:.13; pointer-events:none; background-image:radial-gradient(rgb(255 255 255 / 26%) .65px, transparent .65px); background-size:7px 7px; mask-image:linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent); }
        .pm-discover-heading { display:flex; align-items:flex-end; justify-content:space-between; gap:35px; margin-bottom:36px; }
        .pm-discover-heading-copy { max-width:740px; }
        .pm-discover-eyebrow { display:inline-flex; align-items:center; gap:10px; padding:8px 13px 8px 8px; border:1px solid var(--discover-border); border-radius:999px; color:#d4e1cb; background:linear-gradient(120deg, rgb(255 255 255 / 11%), rgb(255 255 255 / 4%)); box-shadow:inset 0 1px 0 rgb(255 255 255 / 13%); font-size:9px; font-weight:850; letter-spacing:.19em; -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px); }
        .pm-discover-eyebrow-icon { display:grid; width:25px; height:25px; place-items:center; border:1px solid rgb(255 255 255 / 17%); border-radius:50%; color:#e1ebd9; background:rgb(172 196 158 / 16%); font-size:11px; }
        .pm-discover-heading h2 { margin:20px 0 0; color:#f5f7f1; font-size:clamp(2.15rem,4.2vw,3.75rem); font-weight:850; line-height:1.04; letter-spacing:-.06em; text-wrap:balance; }
        .pm-discover-heading h2 span { color:#b9cba9; }
        .pm-discover-heading p { max-width:630px; margin:16px 0 0; color:var(--discover-muted); font-size:14px; line-height:1.9; }
        .pm-discover-view-all { display:inline-flex; min-height:49px; flex:0 0 auto; align-items:center; justify-content:center; gap:12px; padding:0 18px; border:1px solid rgb(255 255 255 / 23%); border-radius:15px; color:#f3f6ef; background:linear-gradient(130deg, rgb(255 255 255 / 13%), rgb(255 255 255 / 5%)); box-shadow:0 12px 30px rgb(0 0 0 / 15%), inset 0 1px 0 rgb(255 255 255 / 18%); font-size:12px; font-weight:800; text-decoration:none; -webkit-backdrop-filter:blur(20px); backdrop-filter:blur(20px); transition:transform .25s ease, background .25s ease, border-color .25s ease; }
        .pm-discover-view-all:hover { transform:translateY(-3px); border-color:rgb(222 237 214 / 40%); background:linear-gradient(130deg, rgb(151 180 139 / 28%), rgb(255 255 255 / 8%)); }
        .pm-discover-view-all svg { color:#c4d7b8; }
        .pm-discover-filter-shell { display:grid; grid-template-columns:minmax(220px,.8fr) minmax(0,1.2fr) auto; align-items:center; gap:22px; padding:19px; border:1px solid var(--discover-border); border-radius:23px; background:linear-gradient(125deg, rgb(255 255 255 / 10%), rgb(255 255 255 / 4%)); box-shadow:0 20px 55px rgb(0 0 0 / 15%), inset 0 1px 0 rgb(255 255 255 / 15%); -webkit-backdrop-filter:blur(26px) saturate(135%); backdrop-filter:blur(26px) saturate(135%); }
        .pm-discover-filter-intro { display:flex; align-items:center; gap:13px; min-width:0; }
        .pm-discover-filter-icon { display:grid; width:45px; height:45px; flex:0 0 45px; place-items:center; border:1px solid rgb(255 255 255 / 16%); border-radius:15px; color:#d8e6cf; background:linear-gradient(145deg, rgb(173 198 159 / 20%), rgb(255 255 255 / 5%)); box-shadow:inset 0 1px 0 rgb(255 255 255 / 15%); font-size:16px; }
        .pm-discover-filter-intro strong, .pm-discover-filter-intro small { display:block; }
        .pm-discover-filter-intro strong { color:#f0f4eb; font-size:13px; font-weight:800; }
        .pm-discover-filter-intro small { margin-top:5px; color:var(--discover-muted); font-size:10px; line-height:1.5; }
        .pm-discover-filter-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:13px; }
        .pm-discover-field { display:block; min-width:0; }
        .pm-discover-field > span { display:block; margin:0 0 7px 3px; color:rgb(226 235 220 / 68%); font-size:9px; font-weight:800; letter-spacing:.13em; text-transform:uppercase; }
        .pm-discover-field select { width:100%; min-height:44px; padding:0 38px 0 13px; border:1px solid rgb(255 255 255 / 17%); border-radius:12px; outline:none; color:#f3f6ef; background-color:rgb(12 25 17 / 58%); font:600 12px Inter,system-ui,sans-serif; cursor:pointer; transition:border-color .2s ease, box-shadow .2s ease, background .2s ease; }
        .pm-discover-field select:focus { border-color:rgb(197 219 183 / 65%); box-shadow:0 0 0 3px rgb(176 205 160 / 12%); }
        .pm-discover-field select option { color:#1d2a20; background:#f3f5ef; }
        .pm-discover-clear { display:inline-flex; align-items:center; justify-content:center; gap:7px; min-height:39px; padding:0 12px; border:1px solid rgb(255 255 255 / 17%); border-radius:11px; color:#dce7d5; background:rgb(255 255 255 / 6%); font-size:10px; font-weight:750; cursor:pointer; transition:background .2s ease, transform .2s ease; }
        .pm-discover-clear:hover { transform:translateY(-2px); background:rgb(255 255 255 / 12%); }
        .pm-discover-results-bar { display:flex; align-items:flex-end; justify-content:space-between; gap:18px; margin:39px 2px 17px; }
        .pm-discover-results-kicker { color:#aebfa4; font-size:9px; font-weight:850; letter-spacing:.18em; }
        .pm-discover-results-bar p { margin:6px 0 0; color:#f2f5ee; font-size:13px; font-weight:750; }
        .pm-discover-results-note { display:inline-flex; align-items:center; gap:8px; color:rgb(226 235 220 / 58%); font-size:10px; font-weight:650; }
        .pm-discover-results-note svg { color:#b7cda9; }
        .pm-discover-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:20px; }
        .pm-discover-card { min-width:0; overflow:hidden; border:1px solid rgb(231 242 226 / 16%); border-radius:22px; background:linear-gradient(145deg, rgb(255 255 255 / 10%), rgb(255 255 255 / 4%)); box-shadow:0 17px 40px rgb(0 0 0 / 17%), inset 0 1px 0 rgb(255 255 255 / 13%); -webkit-backdrop-filter:blur(22px) saturate(130%); backdrop-filter:blur(22px) saturate(130%); animation:pmDiscoverCardIn .65s both; animation-delay:calc(var(--pm-card-order, 0) * 55ms); transition:transform .3s ease, border-color .3s ease, box-shadow .3s ease; }
        .pm-discover-card:hover { transform:translateY(-7px); border-color:rgb(210 231 199 / 31%); box-shadow:0 25px 55px rgb(0 0 0 / 25%), inset 0 1px 0 rgb(255 255 255 / 18%); }
        .pm-discover-card-image-link { display:block; color:inherit; text-decoration:none; }
        .pm-discover-card-image-wrap { position:relative; overflow:hidden; aspect-ratio:1.22 / 1; background:#26372b; }
        .pm-discover-card-image-wrap img { display:block; width:100%; height:100%; object-fit:cover; transition:transform .7s cubic-bezier(.2,.7,.2,1), filter .5s ease; }
        .pm-discover-card:hover .pm-discover-card-image-wrap img { transform:scale(1.07); filter:saturate(1.08); }
        .pm-discover-card-image-shade { position:absolute; inset:0; background:linear-gradient(180deg, rgb(10 20 13 / 27%), transparent 32%, transparent 55%, rgb(9 19 12 / 38%)); }
        .pm-discover-category-pill { position:absolute; top:13px; left:13px; display:inline-flex; align-items:center; gap:7px; max-width:calc(100% - 68px); overflow:hidden; padding:7px 10px; border:1px solid rgb(255 255 255 / 27%); border-radius:999px; color:#fff; background:rgb(23 38 27 / 48%); box-shadow:0 7px 18px rgb(0 0 0 / 13%), inset 0 1px 0 rgb(255 255 255 / 13%); font-size:9px; font-weight:800; text-overflow:ellipsis; white-space:nowrap; -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px); }
        .pm-discover-category-pill svg { flex:0 0 auto; color:#d0e1c5; }
        .pm-discover-image-action { position:absolute; top:13px; right:13px; display:grid; width:33px; height:33px; place-items:center; border:1px solid rgb(255 255 255 / 25%); border-radius:50%; color:#fff; background:rgb(255 255 255 / 15%); -webkit-backdrop-filter:blur(16px); backdrop-filter:blur(16px); transition:transform .25s ease, background .25s ease; }
        .pm-discover-card:hover .pm-discover-image-action { transform:rotate(-35deg); background:rgb(177 203 164 / 35%); }
        .pm-discover-image-index { position:absolute; right:14px; bottom:11px; color:rgb(255 255 255 / 74%); font-size:10px; font-weight:800; letter-spacing:.12em; text-shadow:0 2px 8px rgb(0 0 0 / 35%); }
        .pm-discover-card-content { padding:17px 17px 16px; }
        .pm-discover-card-title-row { display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .pm-discover-card-overline { display:block; margin-bottom:6px; color:#a9bea0; font-size:8px; font-weight:850; letter-spacing:.16em; }
        .pm-discover-card-title-row h3 { overflow:hidden; margin:0; color:#f3f6ef; font-size:15px; font-weight:800; letter-spacing:-.025em; text-overflow:ellipsis; white-space:nowrap; }
        .pm-discover-card-paw { display:grid; width:31px; height:31px; flex:0 0 31px; place-items:center; border:1px solid rgb(255 255 255 / 14%); border-radius:11px; color:#c6d8bb; background:rgb(255 255 255 / 7%); font-size:12px; }
        .pm-discover-card-meta { display:flex; align-items:center; justify-content:space-between; gap:10px; min-width:0; margin-top:16px; padding-top:13px; border-top:1px solid rgb(255 255 255 / 10%); }
        .pm-discover-price { display:block; min-width:0; }
        .pm-discover-price small { display:block; margin-bottom:4px; color:rgb(229 237 222 / 48%); font-size:8px; font-weight:800; letter-spacing:.13em; }
        .pm-discover-price strong { display:flex; align-items:center; gap:3px; color:#e6efdd; font-size:12px; font-weight:850; }
        .pm-discover-price strong svg { font-size:14px; }
        .pm-discover-location { display:flex; align-items:center; justify-content:flex-end; gap:6px; min-width:0; color:rgb(230 237 225 / 62%); font-size:9px; font-weight:650; }
        .pm-discover-location svg { flex:0 0 auto; color:#b4cba6; }
        .pm-discover-location span { max-width:100px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .pm-discover-details-link { display:flex; min-height:41px; align-items:center; justify-content:space-between; gap:10px; margin-top:16px; padding:0 13px; border:1px solid rgb(210 231 199 / 22%); border-radius:12px; color:#e7eee1; background:linear-gradient(120deg, rgb(151 180 139 / 16%), rgb(255 255 255 / 4%)); font-size:10px; font-weight:800; text-decoration:none; transition:background .25s ease, border-color .25s ease, transform .25s ease; }
        .pm-discover-details-link svg { color:#c6d9b9; transition:transform .25s ease; }
        .pm-discover-details-link:hover { transform:translateY(-2px); border-color:rgb(210 231 199 / 43%); background:linear-gradient(120deg, rgb(151 180 139 / 30%), rgb(255 255 255 / 8%)); }
        .pm-discover-details-link:hover svg { transform:translateX(4px); }
        .pm-discover-empty { display:flex; min-height:330px; flex-direction:column; align-items:center; justify-content:center; padding:35px 20px; border:1px solid var(--discover-border); border-radius:25px; background:linear-gradient(145deg, rgb(255 255 255 / 9%), rgb(255 255 255 / 3%)); text-align:center; box-shadow:0 18px 45px rgb(0 0 0 / 15%), inset 0 1px 0 rgb(255 255 255 / 12%); -webkit-backdrop-filter:blur(24px); backdrop-filter:blur(24px); }
        .pm-discover-empty-icon { display:grid; width:58px; height:58px; place-items:center; margin-bottom:19px; border:1px solid rgb(255 255 255 / 16%); border-radius:19px; color:#d4e3ca; background:rgb(255 255 255 / 8%); font-size:22px; }
        .pm-discover-empty h3 { margin:9px 0 0; color:#f2f5ee; font-size:22px; font-weight:800; letter-spacing:-.04em; }
        .pm-discover-empty p { max-width:390px; margin:9px 0 0; color:var(--discover-muted); font-size:12px; line-height:1.8; }
        .pm-discover-empty-button { display:inline-flex; align-items:center; gap:10px; min-height:42px; margin-top:19px; padding:0 15px; border:1px solid rgb(255 255 255 / 19%); border-radius:12px; color:#eff4e9; background:rgb(255 255 255 / 8%); font-size:11px; font-weight:800; cursor:pointer; }
        .pm-discover-skeleton { overflow:hidden; padding:9px; border:1px solid var(--discover-border); border-radius:22px; background:rgb(255 255 255 / 6%); }
        .pm-discover-skeleton-image, .pm-discover-skeleton-line, .pm-discover-skeleton-button { background:linear-gradient(100deg, rgb(255 255 255 / 5%) 20%, rgb(255 255 255 / 13%) 45%, rgb(255 255 255 / 5%) 70%); background-size:220% 100%; animation:pmDiscoverShimmer 1.5s linear infinite; }
        .pm-discover-skeleton-image { aspect-ratio:1.22 / 1; border-radius:15px; }
        .pm-discover-skeleton-line { height:10px; width:55%; margin:17px 5px 0; border-radius:20px; }
        .pm-discover-skeleton-title { width:72%; height:13px; }
        .pm-discover-skeleton-button { height:39px; margin:18px 4px 5px; border-radius:11px; }
        @keyframes pmDiscoverShimmer { to { background-position:-220% 0; } }
        @keyframes pmDiscoverCardIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width:1100px) { .pm-discover-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } .pm-discover-filter-shell { grid-template-columns:1fr 1.5fr; } .pm-discover-clear { grid-column:2; justify-self:end; } }
        @media (max-width:760px) { .pm-discover-section { padding-block:68px; } .pm-discover-heading { align-items:flex-start; flex-direction:column; gap:22px; } .pm-discover-heading h2 { font-size:clamp(2rem,8vw,3rem); } .pm-discover-filter-shell { grid-template-columns:1fr; gap:16px; padding:16px; } .pm-discover-clear { grid-column:auto; justify-self:start; } .pm-discover-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:13px; } .pm-discover-card { border-radius:18px; } .pm-discover-card-content { padding:13px; } .pm-discover-card-title-row h3 { font-size:13px; } .pm-discover-card-meta { align-items:flex-start; flex-direction:column; gap:9px; } .pm-discover-location { justify-content:flex-start; } .pm-discover-location span { max-width:160px; } .pm-discover-results-note { display:none; } }
        @media (max-width:440px) { .pm-discover-grid { grid-template-columns:1fr; gap:15px; } .pm-discover-card-image-wrap { aspect-ratio:1.55 / 1; } .pm-discover-card-meta { align-items:center; flex-direction:row; } .pm-discover-location { justify-content:flex-end; } .pm-discover-location span { max-width:115px; } .pm-discover-filter-fields { grid-template-columns:1fr; gap:12px; } .pm-discover-results-bar { margin-top:28px; } }
        @media (prefers-reduced-motion:reduce) { .pm-discover-card, .pm-discover-card-image-wrap img, .pm-discover-details-link, .pm-discover-view-all { animation:none !important; transition:none !important; } }
      `}</style>
    </section>
  );
};

export default PopularSection;
