import { useContext, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import {
  FiArrowRight,
  FiCheckCircle,
  FiHeart,
  FiMapPin,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiShoppingCart,
  FiTrash2,
} from 'react-icons/fi';
import { AuthContext } from '../Provider/AuthContext';
import { useCart } from '../Provider/CartProvider';
import './CartPage.css';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://pawmart-backend-tav8.onrender.com';

const createGroupId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `pm-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

const formatPrice = (value) =>
  `$${Number(value || 0).toLocaleString('en-BD', { maximumFractionDigits: 2 })}`;

const CartPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    productItems,
    adoptionItems,
    itemCount,
    productCount,
    productSubtotal,
    removeFromCart,
    updateQuantity,
    clearProducts,
    clearAdoptions,
  } = useCart();

  const [showProductCheckout, setShowProductCheckout] = useState(false);
  const [showAdoptionForm, setShowAdoptionForm] = useState(false);
  const [isSubmittingProducts, setIsSubmittingProducts] = useState(false);
  const [isSubmittingAdoptions, setIsSubmittingAdoptions] = useState(false);

  const hasItems = itemCount > 0;
  const productKinds = productItems.length;
  const adoptionKinds = adoptionItems.length;
  const savedOwnerEmails = useMemo(
    () => [...new Set(adoptionItems.map((item) => item.ownerEmail).filter(Boolean))],
    [adoptionItems]
  );

  const requireLogin = () => {
    if (user?.email) return true;
    toast.info('Please log in before submitting an order or adoption request.');
    navigate('/login', { state: { from: '/cart' } });
    return false;
  };

  const handleProductCheckout = async (event) => {
    event.preventDefault();
    if (!requireLogin() || !productItems.length) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const buyerName = String(formData.get('buyerName') || '').trim();
    const buyerEmail = String(formData.get('buyerEmail') || '').trim();
    const phoneNumber = String(formData.get('phoneNumber') || '').trim();
    const address = String(formData.get('address') || '').trim();
    const additonalNote = String(formData.get('additonalNote') || '').trim();

    if (!buyerName || !buyerEmail || !phoneNumber || !address) {
      toast.error('Please complete all required delivery details.');
      return;
    }

    setIsSubmittingProducts(true);
    try {
      const response = await fetch(`${API_BASE_URL}/orders/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderGroupId: createGroupId(),
          buyerName,
          buyerEmail,
          phoneNumber,
          address,
          additonalNote,
          date: new Date().toISOString(),
          items: productItems.map((item) => ({
            productId: item.id,
            productName: item.name,
            category: item.category,
            quantity: Number(item.quantity || 1),
            price: Number(item.price || 0),
            image: item.image,
          })),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success === false) {
        throw new Error(data?.message || 'Could not submit the order. Please try again.');
      }

      clearProducts();
      setShowProductCheckout(false);
      form.reset();
      toast.success('Your product order has been placed successfully.');
    } catch (error) {
      console.error('PawMart checkout failed:', error);
      toast.error(error.message || 'Checkout failed. Please try again.');
    } finally {
      setIsSubmittingProducts(false);
    }
  };

  const handleAdoptionSubmit = async (event) => {
    event.preventDefault();
    if (!requireLogin() || !adoptionItems.length) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const requesterName = String(formData.get('requesterName') || '').trim();
    const requesterEmail = String(formData.get('requesterEmail') || '').trim();
    const requesterPhone = String(formData.get('requesterPhone') || '').trim();
    const requesterAddress = String(formData.get('requesterAddress') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!requesterName || !requesterEmail || !requesterPhone || !requesterAddress) {
      toast.error('Please complete all required adoption contact details.');
      return;
    }

    setIsSubmittingAdoptions(true);
    try {
      const response = await fetch(`${API_BASE_URL}/adoptions/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adoptionGroupId: createGroupId(),
          requesterName,
          requesterEmail,
          requesterUid: user?.uid || '',
          requesterPhone,
          requesterAddress,
          message,
          requests: adoptionItems.map((item) => ({
            listingId: item.id,
            petName: item.name,
            category: item.category,
            image: item.image,
            ownerEmail: item.ownerEmail,
            listedPrice: Number(item.price || 0),
            location: item.location,
          })),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success === false) {
        throw new Error(data?.message || 'Could not submit the adoption request. Please try again.');
      }

      clearAdoptions();
      setShowAdoptionForm(false);
      form.reset();
      toast.success('Your adoption request has been submitted. The pet owner can contact you.');
    } catch (error) {
      console.error('PawMart adoption request failed:', error);
      toast.error(error.message || 'Adoption request failed. Please try again.');
    } finally {
      setIsSubmittingAdoptions(false);
    }
  };

  if (!hasItems) {
    return (
      <main className="pm-cart-page">
        <div className="pm-cart-shell">
          <section className="pm-cart-panel pm-cart-empty-page">
            <span className="pm-cart-empty-page-icon"><FiShoppingCart /></span>
            <h2>Your PawMart cart is waiting</h2>
            <p>Add pets to your adoption list or add food and accessories to your shopping cart. Both will appear here, with separate next steps.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/adopt" className="pm-cart-primary-button">Explore pets <FiArrowRight /></Link>
              <Link to="/food-accessories" className="pm-cart-secondary-button">Shop essentials <FiShoppingBag /></Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="pm-cart-page">
      <div className="pm-cart-shell">
        <header className="pm-cart-heading">
          <div>
            <span className="pm-cart-eyebrow"><FiShoppingCart /> PAWMART CHECKOUT</span>
            <h1 className="pm-cart-title">Your <span>PawMart Cart</span></h1>
            <p className="pm-cart-intro">Your products and adoption choices stay together here, while checkout remains separate for each type.</p>
          </div>
          <div className="pm-cart-heading-count"><strong>{itemCount}</strong> saved {itemCount === 1 ? 'item' : 'items'}</div>
        </header>

        <div className="pm-cart-columns">
          <div className="pm-cart-main-column">
            <section className="pm-cart-panel" aria-labelledby="pm-cart-products-title">
              <div className="pm-cart-panel-head">
                <h2 className="pm-cart-panel-title" id="pm-cart-products-title">
                  <span className="pm-cart-panel-title-icon"><FiShoppingBag /></span>
                  Shopping cart
                </h2>
                <span className="pm-cart-section-count">{productCount} units · {productKinds} products</span>
              </div>

              {productItems.length ? (
                <div className="pm-cart-items">
                  {productItems.map((item) => (
                    <article className="pm-cart-item" key={item.id}>
                      <div className="pm-cart-item-image">
                        {item.image ? <img src={item.image} alt={item.name} /> : <span className="pm-cart-empty-inline">No image</span>}
                      </div>
                      <div className="pm-cart-item-info">
                        <span className="pm-cart-item-category">{item.category || 'Pet essential'}</span>
                        <h3 className="pm-cart-item-name">{item.name}</h3>
                        <div className="pm-cart-item-meta">
                          {item.location && <span><FiMapPin className="inline" /> {item.location}</span>}
                          <span>Unit price: {formatPrice(item.price)}</span>
                        </div>
                        <div className="pm-cart-item-price">{formatPrice(item.price * Number(item.quantity || 1))}</div>
                      </div>
                      <div className="pm-cart-item-side">
                        <div className="pm-cart-quantity" aria-label={`Quantity for ${item.name}`}>
                          <button type="button" onClick={() => updateQuantity(item.id, Number(item.quantity || 1) - 1)} disabled={Number(item.quantity || 1) <= 1} aria-label="Decrease quantity"><FiMinus /></button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.id, Number(item.quantity || 1) + 1)} disabled={Number(item.quantity || 1) >= 99} aria-label="Increase quantity"><FiPlus /></button>
                        </div>
                        <button type="button" className="pm-cart-remove" onClick={() => removeFromCart(item.id)}><FiTrash2 /> Remove</button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="pm-cart-empty-inline"><span><FiShoppingBag /></span><div>No food, accessories or care products have been added yet. <Link to="/food-accessories" className="underline underline-offset-2">Browse essentials</Link>.</div></div>
              )}

              {productItems.length > 0 && (
                <>
                  <p className="pm-cart-hint">Product quantities can be changed here. Orders are saved as regular product orders; this demo does not charge a payment method.</p>
                  {user?.email ? (
                    <button type="button" className="pm-cart-primary-button pm-cart-full-button" onClick={() => setShowProductCheckout((value) => !value)}>
                      {showProductCheckout ? 'Close checkout form' : 'Proceed to product checkout'} <FiArrowRight />
                    </button>
                  ) : (
                    <p className="pm-cart-auth-note">Please <Link to="/login" state={{ from: '/cart' }}>log in</Link> to submit your product order. Your cart will stay saved on this browser.</p>
                  )}
                  {showProductCheckout && user?.email && (
                    <form className="pm-cart-checkout-form" onSubmit={handleProductCheckout}>
                      <h3 className="pm-cart-form-title">Delivery details</h3>
                      <div className="pm-cart-form-grid">
                        <div className="pm-cart-field"><label htmlFor="pm-buyer-name">Full name *</label><input id="pm-buyer-name" name="buyerName" defaultValue={user?.displayName || ''} required autoComplete="name" /></div>
                        <div className="pm-cart-field"><label htmlFor="pm-buyer-email">Email *</label><input id="pm-buyer-email" name="buyerEmail" type="email" defaultValue={user?.email || ''} required autoComplete="email" /></div>
                        <div className="pm-cart-field"><label htmlFor="pm-buyer-phone">Phone number *</label><input id="pm-buyer-phone" name="phoneNumber" required autoComplete="tel" /></div>
                        <div className="pm-cart-field"><label htmlFor="pm-buyer-address">Delivery address *</label><input id="pm-buyer-address" name="address" required autoComplete="street-address" /></div>
                        <div className="pm-cart-field pm-cart-field-full"><label htmlFor="pm-buyer-note">Additional note</label><textarea id="pm-buyer-note" name="additonalNote" rows="3" placeholder="Delivery instructions or other details" /></div>
                      </div>
                      <button type="submit" className="pm-cart-primary-button pm-cart-full-button" disabled={isSubmittingProducts}>
                        {isSubmittingProducts ? 'Submitting order…' : `Confirm order · ${formatPrice(productSubtotal)}`} <FiCheckCircle />
                      </button>
                    </form>
                  )}
                </>
              )}
            </section>

            <section className="pm-cart-panel" aria-labelledby="pm-cart-adoption-title">
              <div className="pm-cart-panel-head">
                <h2 className="pm-cart-panel-title" id="pm-cart-adoption-title">
                  <span className="pm-cart-panel-title-icon"><FiHeart /></span>
                  Adoption list
                </h2>
                <span className="pm-cart-section-count">{adoptionKinds} {adoptionKinds === 1 ? 'pet' : 'pets'}</span>
              </div>

              {adoptionItems.length ? (
                <div className="pm-cart-items">
                  {adoptionItems.map((item) => (
                    <article className="pm-cart-item" key={item.id}>
                      <div className="pm-cart-item-image">
                        {item.image ? <img src={item.image} alt={item.name} /> : <span className="pm-cart-empty-inline">No image</span>}
                      </div>
                      <div className="pm-cart-item-info">
                        <span className="pm-cart-item-category">Adoption request · {item.category}</span>
                        <h3 className="pm-cart-item-name">{item.name}</h3>
                        <div className="pm-cart-item-meta">
                          {item.location && <span><FiMapPin className="inline" /> {item.location}</span>}
                          {item.ownerEmail && <span>Listed by {item.ownerEmail}</span>}
                        </div>
                        <div className="pm-cart-item-price">Listed amount: {formatPrice(item.price)} <span className="font-normal opacity-65">(not charged here)</span></div>
                      </div>
                      <div className="pm-cart-item-side">
                        <span className="pm-cart-section-count">× 1 pet</span>
                        <button type="button" className="pm-cart-remove" onClick={() => removeFromCart(item.id)}><FiTrash2 /> Remove</button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="pm-cart-empty-inline"><span><FiHeart /></span><div>No pets saved for adoption yet. <Link to="/adopt" className="underline underline-offset-2">Explore adoptable pets</Link>.</div></div>
              )}

              {adoptionItems.length > 0 && (
                <>
                  <p className="pm-cart-hint">Pets are not processed as ordinary products. Submitting this form sends a separate adoption enquiry to PawMart for follow-up; it does not collect payment or confirm ownership transfer.</p>
                  {user?.email ? (
                    <button type="button" className="pm-cart-primary-button pm-cart-full-button" onClick={() => setShowAdoptionForm((value) => !value)}>
                      {showAdoptionForm ? 'Close adoption form' : 'Continue adoption request'} <FiHeart />
                    </button>
                  ) : (
                    <p className="pm-cart-auth-note">Please <Link to="/login" state={{ from: '/cart' }}>log in</Link> to submit an adoption enquiry. Your selected pets will remain saved.</p>
                  )}
                  {showAdoptionForm && user?.email && (
                    <form className="pm-cart-checkout-form" onSubmit={handleAdoptionSubmit}>
                      <h3 className="pm-cart-form-title">About you and your future pet</h3>
                      <div className="pm-cart-form-grid">
                        <div className="pm-cart-field"><label htmlFor="pm-adopter-name">Full name *</label><input id="pm-adopter-name" name="requesterName" defaultValue={user?.displayName || ''} required autoComplete="name" /></div>
                        <div className="pm-cart-field"><label htmlFor="pm-adopter-email">Email *</label><input id="pm-adopter-email" name="requesterEmail" type="email" defaultValue={user?.email || ''} required autoComplete="email" /></div>
                        <div className="pm-cart-field"><label htmlFor="pm-adopter-phone">Phone number *</label><input id="pm-adopter-phone" name="requesterPhone" required autoComplete="tel" /></div>
                        <div className="pm-cart-field"><label htmlFor="pm-adopter-address">Address / city *</label><input id="pm-adopter-address" name="requesterAddress" required autoComplete="street-address" /></div>
                        <div className="pm-cart-field pm-cart-field-full"><label htmlFor="pm-adopter-message">A short note</label><textarea id="pm-adopter-message" name="message" rows="3" placeholder="Tell the pet owner a little about your home and care plans (optional)." /></div>
                      </div>
                      <button type="submit" className="pm-cart-primary-button pm-cart-full-button" disabled={isSubmittingAdoptions}>
                        {isSubmittingAdoptions ? 'Submitting request…' : `Send ${adoptionKinds} adoption ${adoptionKinds === 1 ? 'request' : 'requests'}`} <FiCheckCircle />
                      </button>
                    </form>
                  )}
                </>
              )}
            </section>
          </div>

          <aside className="pm-cart-side-column">
            <section className="pm-cart-panel">
              <div className="pm-cart-panel-head">
                <h2 className="pm-cart-panel-title"><span className="pm-cart-panel-title-icon"><FiShoppingCart /></span>Order summary</h2>
              </div>
              <div className="pm-cart-summary-row"><span>Different products</span><strong>{productKinds}</strong></div>
              <div className="pm-cart-summary-row"><span>Total product units</span><strong>{productCount}</strong></div>
              <div className="pm-cart-summary-row"><span>Product subtotal</span><strong>{formatPrice(productSubtotal)}</strong></div>
              <div className="pm-cart-summary-row"><span>Adoption enquiries</span><strong>{adoptionKinds}</strong></div>
              <div className="pm-cart-summary-row pm-cart-summary-total"><span>Product total</span><strong>{formatPrice(productSubtotal)}</strong></div>
              <p className="pm-cart-bottom-note">Delivery fees, payment method and final availability are confirmed by the seller. No online payment is taken by this prototype.</p>
            </section>

            <section className="pm-cart-panel">
              <div className="pm-cart-panel-head">
                <h2 className="pm-cart-panel-title"><span className="pm-cart-panel-title-icon"><FiCheckCircle /></span>Separate next steps</h2>
              </div>
              <div className="pm-cart-summary-row"><span>Food & accessories</span><strong>Product order</strong></div>
              <div className="pm-cart-summary-row"><span>Pets</span><strong>Adoption enquiry</strong></div>
              <p className="pm-cart-hint">A pet never goes through the product order endpoint. A product never goes through the adoption request endpoint.</p>
              {savedOwnerEmails.length > 0 && <p className="pm-cart-bottom-note">{savedOwnerEmails.length} pet owner contact {savedOwnerEmails.length === 1 ? 'address' : 'addresses'} saved with your adoption selections.</p>}
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
