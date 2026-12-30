import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tag, ShieldCheck } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal'
];

const inputStyle = {
  width: '100%',
  height: '46px',
  padding: '0 0.9rem',
  border: '1px solid #E9EDE5',
  borderRadius: '8px',
  backgroundColor: '#FAF9F5',
  color: '#242824',
  fontSize: '0.95rem'
};

const labelStyle = {
  fontSize: '0.75rem',
  fontWeight: '600',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '0.4rem',
  display: 'block',
  color: '#143420'
};

const Checkout = () => {
  const { cart, activeCoupon, couponError, applyCoupon, removeCoupon, placeOrder, user } = useContext(AppContext);
  const navigate = useNavigate();

  // Contact & Shipping state
  const [fullName, setFullName] = useState(user?.loggedIn ? user.name : '');
  const [email, setEmail] = useState(user?.loggedIn ? user.email : '');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState(user?.address?.street || '');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState(user?.address?.city || '');
  const [stateName, setStateName] = useState('Maharashtra');
  const [pinCode, setPinCode] = useState(user?.address?.zip || '');
  const [couponCode, setCouponCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/shop');
    }
  }, [cart, navigate]);

  const subtotal = cart.reduce((sum, item) => sum + ((item.product.price > 0 ? item.product.price : 600) * item.quantity), 0);
  const shipping = 49;
  const discountAmount = activeCoupon ? subtotal * activeCoupon.discount : 0;
  const discountedSubtotal = subtotal - discountAmount;
  const total = discountedSubtotal + shipping;

  const handleCouponApply = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCoupon(couponCode);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !street.trim() || !city.trim() || !/^\d{6}$/.test(pinCode.trim())) {
      alert('Please complete all required fields, including a valid 6-digit PIN Code.');
      return;
    }

    setIsProcessing(true);

    const createdOrder = placeOrder({
      name: fullName.trim(),
      email: email.trim(),
      subtotal,
      shipping,
      tax: 0,
      total,
      discount: discountAmount,
      address: {
        street: landmark.trim() ? `${street.trim()}, ${landmark.trim()}` : street.trim(),
        city: `${city.trim()}, ${stateName}`,
        zip: pinCode.trim(),
        country: 'India',
        phone: `+91 ${phone.trim()}`
      }
    });

    setIsProcessing(false);
    navigate(`/order-tracking/${createdOrder.id}`);
  };

  return (
    <main className="checkout-page" style={{ paddingTop: 'calc(var(--header-height) + 2.5rem)', paddingBottom: '5rem', background: '#FFF0DB', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '1160px' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ display: 'block', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B99A55', marginBottom: '0.4rem' }}>
            RV NUTRIFOODS CHECKOUT
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)', fontWeight: 500, color: '#143420', margin: 0, letterSpacing: '-0.02em' }}>
            Checkout
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div
            className="mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.25fr 1fr',
              gap: '2.5rem',
              alignItems: 'start'
            }}
          >
            {/* Left Column: Contact & Shipping */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', minWidth: 0 }}>
              {/* Contact Information */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E9EDE5',
                  borderRadius: '16px',
                  padding: 'clamp(1.5rem, 3vw, 2rem)'
                }}
              >
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#143420', marginBottom: '1.25rem' }}>
                  Contact Information
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={labelStyle}>Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Phone Number (+91)</label>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E9EDE5', borderRadius: '8px', backgroundColor: '#FAF9F5', height: '46px', overflow: 'hidden' }}>
                        <span style={{ padding: '0 0.75rem', fontSize: '0.9rem', fontWeight: 600, color: '#143420', borderRight: '1px solid #E9EDE5', height: '100%', display: 'flex', alignItems: 'center' }}>
                          +91
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          required
                          style={{ ...inputStyle, border: 'none', height: '100%', borderRadius: 0 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E9EDE5',
                  borderRadius: '16px',
                  padding: 'clamp(1.5rem, 3vw, 2rem)'
                }}
              >
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#143420', marginBottom: '1.25rem' }}>
                  Shipping Address
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div>
                    <label style={labelStyle}>Street Address</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="House / Flat No., Building, Street"
                      required
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Apartment / Landmark (optional)</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="Apartment, Suite, or nearby landmark"
                      style={inputStyle}
                    />
                  </div>
                  <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={labelStyle}>City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        required
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>State</label>
                      <select
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        style={inputStyle}
                      >
                        {indianStates.map(st => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={labelStyle}>6-Digit PIN Code</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="400001"
                        required
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Country</label>
                      <input
                        type="text"
                        value="India"
                        readOnly
                        style={{ ...inputStyle, opacity: 0.8, cursor: 'default' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E9EDE5',
                  borderRadius: '16px',
                  padding: 'clamp(1.5rem, 3vw, 2rem)'
                }}
              >
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#143420', marginBottom: '1.25rem' }}>
                  Order Summary
                </h2>

                <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
                  {cart.map((item, idx) => (
                    <div
                      key={`${item.product.id}-${idx}`}
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'center',
                        paddingBottom: '1rem',
                        borderBottom: '1px solid #E9EDE5'
                      }}
                    >
                      <div
                        style={{
                          width: '72px',
                          height: '72px',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          border: '1px solid #E9EDE5',
                          backgroundColor: '#FAF9F5',
                          flexShrink: 0
                        }}
                      >
                        <img
                          src="/products/golden-elixir-box.webp"
                          alt={item.product.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: 600, color: '#143420' }}>
                          {item.product.name}
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: '#242824', opacity: 0.75 }}>
                          Qty: {item.quantity} · 30 Sachets × 2g | 60g
                        </p>
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#143420', whiteSpace: 'nowrap' }}>
                        ₹{((item.product.price > 0 ? item.product.price : 600) * item.quantity).toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Coupon Code */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={labelStyle}>Coupon Code</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                      <Tag size={15} color="#B99A55" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon code"
                        style={{ ...inputStyle, paddingLeft: '2.25rem' }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleCouponApply}
                      style={{
                        height: '46px',
                        padding: '0 1.25rem',
                        backgroundColor: '#143420',
                        color: '#FFFFFF',
                        border: '1px solid #143420',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p style={{ color: '#B91C1C', fontSize: '0.8rem', marginTop: '0.4rem', marginBottom: 0 }}>{couponError}</p>}
                  {activeCoupon && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', fontSize: '0.85rem', color: '#143420' }}>
                      <span>Applied: <strong>{activeCoupon.code}</strong></span>
                      <button type="button" onClick={removeCoupon} style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', color: '#143420', fontSize: '0.8rem' }}>
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Totals */}
                <div style={{ display: 'grid', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid #E9EDE5', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: '#242824' }}>
                    <span>Subtotal</span>
                    <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: '#242824' }}>
                    <span>Shipping</span>
                    <span>₹{shipping}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: '#143420' }}>
                      <span>Discount</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 600, color: '#143420', paddingTop: '0.75rem', borderTop: '1px solid #E9EDE5' }}>
                    <span>Total</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#E9EDE5',
                    borderRadius: '8px',
                    padding: '0.85rem 1rem',
                    fontSize: '0.85rem',
                    color: '#143420',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <ShieldCheck size={18} color="#B99A55" style={{ flexShrink: 0 }} />
                  <span>Prototype checkout: no real payment is collected.</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: '#143420',
                    color: '#FFFFFF',
                    border: '1px solid #143420',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    cursor: 'pointer'
                  }}
                >
                  {isProcessing ? 'Processing...' : 'Place Demo Order'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Checkout;
