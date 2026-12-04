import { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiArrowRight, FiHeart, FiMapPin, FiShoppingCart, FiTag } from 'react-icons/fi';
import { AuthContext } from '../Provider/AuthContext';
import { useCart } from '../Provider/CartProvider';
import './SuppliesDetails.css';

const SERVICES_API = 'https://pawmarkt.vercel.app/services';

const formatPrice = (value) =>
  `$${Number(String(value ?? 0).replace(/[^0-9.]/g, '') || 0).toLocaleString('en-BD', { maximumFractionDigits: 2 })}`;

const SuppliesDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { addToCart } = useCart();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const isPetListing = String(service?.category || '').trim().toLowerCase() === 'pets';

  useEffect(() => {
    const controller = new AbortController();

    const loadService = async () => {
      setLoading(true);
      setLoadError('');
      try {
        const response = await fetch(`${SERVICES_API}/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('This listing could not be loaded. Please try again.');
        const data = await response.json();
        if (!data || !data._id) throw new Error('This listing may have been removed.');
        setService(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('PawMart listing details error:', error);
          setLoadError(error.message || 'Unable to load this listing.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadService();
    return () => controller.abort();
  }, [id]);

  const handleAddToCart = () => {
    const result = addToCart(service);
    if (!result.added && result.reason === 'missing-id') {
      toast.error('This listing cannot be added to your cart.');
      return;
    }
    if (isPetListing) {
      toast.success(result.added ? 'Added to your adoption list in Cart.' : 'This pet is already in your adoption list.');
    } else {
      toast.success(result.added ? 'Added to your shopping cart.' : 'This item is already in your cart.');
    }
  };

  if (loading) {
    return <main className="pm-detail-page"><div className="pm-detail-state"><span className="pm-detail-spinner" />Loading listing details…</div></main>;
  }

  if (loadError || !service) {
    return (
      <main className="pm-detail-page">
        <section className="pm-detail-state pm-detail-state-error">
          <h1>Listing unavailable</h1>
          <p>{loadError || 'This listing could not be found.'}</p>
          <Link to={isPetListing ? '/adopt' : '/food-accessories'} className="pm-detail-primary-link">Back to listings <FiArrowRight /></Link>
        </section>
      </main>
    );
  }

  return (
    <main className="pm-detail-page">
      <div className="pm-detail-shell">
        <Link to={isPetListing ? '/adopt' : '/food-accessories'} className="pm-detail-back"><FiArrowLeft /> Back to {isPetListing ? 'Adopt' : 'Food & Accessories'}</Link>
        <section className="pm-detail-card">
          <div className="pm-detail-media">
            <img src={service.image} alt={service.name || 'PawMart listing'} />
            <span className="pm-detail-category"><FiTag /> {service.category || 'Pet care'}</span>
            <span className="pm-detail-media-shade" />
          </div>
          <div className="pm-detail-content">
            <span className="pm-detail-eyebrow">{isPetListing ? 'A NEW FRIEND MAY BE WAITING' : 'A PAWMART EVERYDAY PICK'}</span>
            <h1>{service.name}</h1>
            <p className="pm-detail-description">{service.description || 'Discover more about this PawMart listing.'}</p>

            <div className="pm-detail-info-grid">
              <div className="pm-detail-info-cell"><span>Category</span><strong>{service.category}</strong></div>
              <div className="pm-detail-info-cell"><span>Listed amount</span><strong>{formatPrice(service.price)}</strong></div>
              <div className="pm-detail-info-cell"><span>Location</span><strong><FiMapPin /> {service.location || 'Not specified'}</strong></div>
              <div className="pm-detail-info-cell"><span>Listed date</span><strong>{service.date || 'Not specified'}</strong></div>
              <div className="pm-detail-info-cell pm-detail-info-owner"><span>Listed by</span><strong>{service.email || 'PawMart community member'}</strong></div>
            </div>

            <div className="pm-detail-action-panel">
              <div className="pm-detail-action-copy">
                <span className="pm-detail-action-icon">{isPetListing ? <FiHeart /> : <FiShoppingCart />}</span>
                <div>
                  <strong>{isPetListing ? 'Keep this pet in your adoption list' : 'Save this item to your shopping cart'}</strong>
                  <p>{isPetListing ? 'You will send an adoption enquiry separately from product orders.' : 'You can add more items and check out together from your cart.'}</p>
                </div>
              </div>
              <div className="pm-detail-actions">
                <button type="button" className="pm-detail-primary-button" onClick={handleAddToCart}>
                  <FiShoppingCart /> Add to Cart
                </button>
                <Link to="/cart" className="pm-detail-secondary-button">View Cart <FiArrowRight /></Link>
              </div>
            </div>
            <p className="pm-detail-account-note">
              {user?.email ? `Signed in as ${user.email}` : 'You can save items before logging in. Login is required only when you submit an order or adoption enquiry.'}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default SuppliesDetails;
