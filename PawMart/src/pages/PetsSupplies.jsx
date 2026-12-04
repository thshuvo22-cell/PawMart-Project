import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaPaw,
  FaSlidersH,
  FaTag,
} from 'react-icons/fa';
import { MdOutlineAttachMoney } from 'react-icons/md';
import './PetsSupplies.css';

const SERVICES_API = 'https://pawmarkt.vercel.app/services';
const PRODUCT_CATEGORIES = ['Food', 'Accessories', 'Care Product'];
const LOCATIONS = ['Dhaka', 'Chattogram', 'Rajshahi', 'Sylhet', 'Khulna', 'Barishal'];
const ITEMS_PER_PAGE = 12;

/**
 * Shared listing page for the Adopt and Pet Food & Accessories routes.
 * Existing MongoDB records are read as-is; no records are migrated or changed.
 * listingType="adopt"    -> category === "Pets"
 * listingType="products" -> category !== "Pets"
 */
const PetsSupplies = ({ listingType = 'all' }) => {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadError, setLoadError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  const isAdoptPage = listingType === 'adopt';
  const isProductsPage = listingType === 'products';

  const pageEyebrow = isAdoptPage ? 'FIND YOUR NEW BEST FRIEND' : 'DISCOVER SOMETHING GOOD';
  const pageDescription = isAdoptPage
    ? 'Meet lovely pets waiting for a safe, caring and forever home.'
    : isProductsPage
      ? 'Explore food, accessories and everyday essentials for happier, healthier pets.'
      : 'Explore pets and helpful essentials for every kind of companion.';

  useEffect(() => {
    const controller = new AbortController();

    const loadServices = async () => {
      const params = new URLSearchParams();
      if (isAdoptPage) params.set('category', 'Pets');
      else if (category) params.set('category', category);
      if (location) params.set('location', location);

      try {
        const query = params.toString();
        const response = await fetch(`${SERVICES_API}${query ? `?${query}` : ''}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load listings (${response.status})`);
        }

        const data = await response.json();
        const records = Array.isArray(data) ? data : [];
        const visibleRecords = records.filter((item) => {
          const itemCategory = String(item?.category || '').trim().toLowerCase();
          if (isAdoptPage) return itemCategory === 'pets';
          if (isProductsPage) return itemCategory !== 'pets';
          return true;
        });

        setServices(visibleRecords);
        setCurrentPage(1);
        setLoadError('');
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('PawMart listing load failed:', error);
          setLoadError('We could not load the listings right now. Please try again.');
          setServices([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadServices();
    return () => controller.abort();
  }, [category, location, isAdoptPage, isProductsPage, retryKey]);

  const totalPages = Math.max(1, Math.ceil(services.length / ITEMS_PER_PAGE));
  const currentItems = useMemo(() => {
    const firstIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return services.slice(firstIndex, firstIndex + ITEMS_PER_PAGE);
  }, [services, currentPage]);

  const categoryOptions = isAdoptPage
    ? [{ value: '', label: 'All Pets' }]
    : isProductsPage
      ? [
          { value: '', label: 'All Food & Accessories' },
          ...PRODUCT_CATEGORIES.map((value) => ({ value, label: value })),
        ]
      : [
          { value: '', label: 'All Listings' },
          { value: 'Pets', label: 'Pets' },
          ...PRODUCT_CATEGORIES.map((value) => ({ value, label: value })),
        ];

  const handleFilterChange = (setter) => (event) => {
    setter(event.target.value);
    setLoading(true);
    setLoadError('');
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => {
    const safePage = Math.min(Math.max(pageNumber, 1), totalPages);
    setCurrentPage(safePage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setLoading(true);
    setLoadError('');
    setRetryKey((value) => value + 1);
  };

  return (
    <main className="pm-listings-page">
      <div className="pm-listings-glow pm-listings-glow-one" aria-hidden="true" />
      <div className="pm-listings-glow pm-listings-glow-two" aria-hidden="true" />

      <div className="pm-listings-shell">
        <header className="pm-listings-header">
          <div className="pm-listings-eyebrow">
            <span className="pm-listings-eyebrow-icon"><FaPaw /></span>
            {pageEyebrow}
          </div>
          <h1 className="pm-listings-title">
            {isAdoptPage ? (
              <>Adopt <span>a Pet</span></>
            ) : isProductsPage ? (
              <>Pet Food <span>&amp; Accessories</span></>
            ) : (
              <>Pet Care <span>Listings</span></>
            )}
          </h1>
          <p className="pm-listings-description">{pageDescription}</p>
          <div className="pm-listings-divider" aria-hidden="true">
            <span />
            <FaPaw />
            <span />
          </div>
        </header>

        <section className="pm-listings-filter" aria-label="Filter listings">
          <div className="pm-listings-filter-heading">
            <span className="pm-listings-filter-icon"><FaSlidersH /></span>
            <div>
              <h2>Find what you need</h2>
              <p>Filter the collection by category and location</p>
            </div>
          </div>

          <div className="pm-listings-filter-controls">
            <label className="pm-listings-control">
              <span>Category</span>
              <select value={category} onChange={handleFilterChange(setCategory)} aria-label="Filter by category">
                {categoryOptions.map((option) => (
                  <option key={option.value || 'all'} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>

            <label className="pm-listings-control">
              <span>Location</span>
              <select value={location} onChange={handleFilterChange(setLocation)} aria-label="Filter by location">
                <option value="">All Locations</option>
                {LOCATIONS.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
          </div>

          {(category || location) && (
            <button
              type="button"
              className="pm-listings-clear"
              onClick={() => {
                setCategory('');
                setLocation('');
                setLoading(true);
                setLoadError('');
                setCurrentPage(1);
              }}
            >
              Clear filters
            </button>
          )}
        </section>

        <div className="pm-listings-results-bar">
          <p>
            {loading ? 'Finding listings…' : (
              <>
                Showing <strong>{services.length}</strong> {isAdoptPage ? 'pets' : 'items'}
              </>
            )}
          </p>
          <span className="pm-listings-results-note">
            <FaPaw /> {isAdoptPage ? 'Every pet deserves a loving home' : 'Made for every kind of pet parent'}
          </span>
        </div>

        {loading ? (
          <div className="pm-listings-state" role="status">
            <span className="pm-listings-spinner" />
            <p>Loading the PawMart collection…</p>
          </div>
        ) : loadError ? (
          <div className="pm-listings-state pm-listings-empty">
            <span className="pm-listings-empty-icon"><FaPaw /></span>
            <h2>Something went wrong</h2>
            <p>{loadError}</p>
            <button type="button" onClick={handleRetry} className="pm-listings-retry">Try again <FaArrowRight /></button>
          </div>
        ) : currentItems.length > 0 ? (
          <>
            <div className="pm-listings-grid">
              {currentItems.map((service, index) => (
                <article className="pm-listing-card" key={service._id}>
                  <Link to={`/details/${service._id}`} className="pm-listing-image-link" aria-label={`View ${service?.name || 'listing'} details`}>
                    <div className="pm-listing-image-wrap">
                      <img
                        src={service?.image}
                        alt={service?.name || 'PawMart listing'}
                        className="pm-listing-image"
                        loading="lazy"
                      />
                      <div className="pm-listing-image-shade" />
                      <span className="pm-listing-category"><FaTag /> {service?.category || 'Pet Care'}</span>
                      <span className="pm-listing-image-arrow"><FaArrowRight /></span>
                      <span className="pm-listing-index">{String((currentPage - 1) * ITEMS_PER_PAGE + index + 1).padStart(2, '0')}</span>
                    </div>
                  </Link>

                  <div className="pm-listing-card-body">
                    <div className="pm-listing-card-kicker-row">
                      <span className="pm-listing-card-kicker">PAWMART PICK</span>
                      <span className="pm-listing-paw"><FaPaw /></span>
                    </div>
                    <h2 className="pm-listing-name">{service?.name || 'Pet care item'}</h2>
                    <div className="pm-listing-meta-label">PRICE</div>
                    <div className="pm-listing-price-location">
                      <span className="pm-listing-price"><MdOutlineAttachMoney /> {service?.price ?? 'Contact for price'}</span>
                      <span className="pm-listing-location"><FaMapMarkerAlt /> {service?.location || 'Location not specified'}</span>
                    </div>
                    <Link to={`/details/${service._id}`} className="pm-listing-details-link">
                      View details <FaArrowRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="pm-listings-state pm-listings-empty">
            <span className="pm-listings-empty-icon"><FaPaw /></span>
            <h2>{isAdoptPage ? 'No pets listed yet' : 'No items found'}</h2>
            <p>
              {isAdoptPage
                ? 'New pets added to PawMart will appear here.'
                : 'Food, accessories and care products will appear here when listed.'}
            </p>
          </div>
        )}

        {!loading && !loadError && totalPages > 1 && (
          <nav className="pm-listings-pagination" aria-label="Listings pages">
            <button type="button" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                type="button"
                key={index + 1}
                onClick={() => handlePageChange(index + 1)}
                className={currentPage === index + 1 ? 'is-active' : ''}
                aria-current={currentPage === index + 1 ? 'page' : undefined}
              >
                {index + 1}
              </button>
            ))}
            <button type="button" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
          </nav>
        )}
      </div>
    </main>
  );
};

export default PetsSupplies;
