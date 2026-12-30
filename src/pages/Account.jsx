import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, Package, MapPin, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';

const Account = () => {
  const { user, orders, logIn, logOut, updateUserDetails } = useContext(AppContext);

  // Login / Sign Up form inputs
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  // Address edit state
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [street, setStreet] = useState(user?.address?.street || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [zip, setZip] = useState(user?.address?.zip || '');
  const [country, setCountry] = useState(user?.address?.country || 'India');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput) return;

    if (isRegistering) {
      logIn(emailInput.trim(), passwordInput, nameInput.trim());
    } else {
      logIn(emailInput.trim(), passwordInput);
    }
  };

  const handleLogOut = () => {
    logOut();
  };

  const handleAddressSave = (e) => {
    e.preventDefault();
    updateUserDetails({
      address: {
        street: street.trim(),
        city: city.trim(),
        zip: zip.trim(),
        country,
        phone: user.address?.phone || ''
      }
    });
    setIsEditingAddress(false);
  };

  const hasSavedAddress = Boolean(user?.address?.street || user?.address?.city || user?.address?.zip);
  const userOrders = orders.filter(o => (o.email || '').toLowerCase() === (user?.email || '').toLowerCase());

  if (!user || !user.loggedIn) {
    return (
      <motion.main
        className="account-login-page"
        style={{ paddingTop: 'calc(var(--header-height) + 4rem)', paddingBottom: '6rem', minHeight: '85vh', background: '#FFF0DB' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container" style={{ maxWidth: '480px' }}>
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E9EDE5',
              borderRadius: '20px',
              padding: 'clamp(2rem, 4vw, 3rem)',
              color: '#242824'
            }}
          >
            <span
              style={{
                display: 'block',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#B99A55',
                marginBottom: '0.5rem'
              }}
            >
              RV NUTRIFOODS
            </span>
            <h1 style={{ fontSize: '1.85rem', fontWeight: '500', textAlign: 'center', marginBottom: '0.5rem', letterSpacing: '-0.02em', color: '#143420' }}>
              {isRegistering ? 'Create Account' : 'Sign In'}
            </h1>
            <p style={{ fontSize: '0.9rem', opacity: 0.75, textAlign: 'center', marginBottom: '2rem', color: '#242824' }}>
              {isRegistering ? 'Create your RV Nutrifoods account to manage orders and addresses.' : 'Sign in to view your orders and saved addresses.'}
            </p>

            <form onSubmit={handleLoginSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
              {isRegistering && (
                <div className="form-group">
                  <label style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block', color: '#143420' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #E9EDE5', borderRadius: '8px', background: '#FAF9F5', color: '#242824' }}
                  />
                </div>
              )}
              <div className="form-group">
                <label style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block', color: '#143420' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  required
                  style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #E9EDE5', borderRadius: '8px', background: '#FAF9F5', color: '#242824' }}
                />
              </div>
              <div className="form-group">
                <label style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block', color: '#143420' }}>
                  Password
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #E9EDE5', borderRadius: '8px', background: '#FAF9F5', color: '#242824' }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  backgroundColor: '#143420',
                  color: '#FFFFFF',
                  border: '1px solid #143420',
                  borderRadius: '8px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  fontSize: '0.9rem',
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  marginTop: '0.5rem'
                }}
              >
                {isRegistering ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div style={{ marginTop: '1.75rem', textAlign: 'center', fontSize: '0.9rem', color: '#242824' }}>
              {isRegistering ? (
                <span>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setIsRegistering(false)}
                    style={{ background: 'none', border: 'none', textDecoration: 'underline', color: '#143420', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Sign In
                  </button>
                </span>
              ) : (
                <span>
                  New to RV Nutrifoods?{' '}
                  <button
                    type="button"
                    onClick={() => setIsRegistering(true)}
                    style={{ background: 'none', border: 'none', textDecoration: 'underline', color: '#143420', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Create Account
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.main>
    );
  }

  return (
    <motion.main
      className="account-dashboard-page"
      style={{ paddingTop: 'calc(var(--header-height) + 3rem)', paddingBottom: '5rem', minHeight: '90vh', background: '#FFF0DB' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container" style={{ maxWidth: '1040px' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          <div>
            <span className="hero-eyebrow" style={{ color: '#B99A55', fontSize: '13px', letterSpacing: '0.1em', fontWeight: 600 }}>
              MY ACCOUNT
            </span>
            <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', fontWeight: '500', letterSpacing: '-0.02em', margin: '0.35rem 0 0 0', color: '#143420' }}>
              Welcome, {user.name}
            </h1>
            <p style={{ opacity: 0.75, fontSize: '0.95rem', margin: '0.35rem 0 0 0', color: '#242824' }}>
              {user.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogOut}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'transparent',
              color: '#143420',
              border: '1px solid #143420',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 600,
              padding: '0.65rem 1.25rem',
              cursor: 'pointer'
            }}
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Profile Details Card */}
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid #E9EDE5',
            borderRadius: '16px',
            padding: '1.5rem 2rem',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap'
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#E9EDE5',
              color: '#143420',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <User size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#143420', margin: '0 0 0.2rem 0' }}>Profile Details</h2>
            <p style={{ margin: 0, fontSize: '0.92rem', color: '#242824', opacity: 0.85 }}>
              {user.name} · {user.email}
            </p>
          </div>
        </div>

        {/* Dashboard Grid Split */}
        <div
          className="tablet-stack"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.65fr 1fr',
            gap: '2rem',
            alignItems: 'start'
          }}
        >
          {/* Left Side: My Orders */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E9EDE5',
              borderRadius: '16px',
              padding: '2rem'
            }}
          >
            <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#143420' }}>
              <Package size={18} color="#B99A55" />
              <span>My Orders ({userOrders.length})</span>
            </h3>

            {userOrders.length === 0 ? (
              <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: '#242824' }}>
                <Package size={36} color="#B99A55" style={{ margin: '0 auto 0.75rem auto', opacity: 0.85 }} />
                <p style={{ opacity: 0.75, marginBottom: '1.5rem' }}>You have not placed any orders yet.</p>
                <Link
                  to="/shop"
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#143420',
                    color: '#FFFFFF',
                    border: '1px solid #143420',
                    borderRadius: '6px',
                    padding: '0.75rem 1.5rem',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    textDecoration: 'none'
                  }}
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {userOrders.map(order => (
                  <div
                    key={order.id}
                    style={{
                      border: '1px solid #E9EDE5',
                      borderRadius: '12px',
                      padding: '1.25rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <strong style={{ fontSize: '0.95rem', color: '#143420' }}>Order ID: {order.id}</strong>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: '700',
                            padding: '0.2rem 0.55rem',
                            borderRadius: '4px',
                            background: '#E9EDE5',
                            color: '#143420'
                          }}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.8rem', opacity: 0.7, margin: '0.35rem 0 0.15rem 0', color: '#242824' }}>Date: {order.date}</p>
                      <p style={{ fontSize: '0.8rem', opacity: 0.85, margin: 0, color: '#242824' }}>
                        Items: {order.items.reduce((s, i) => s + i.quantity, 0)}
                      </p>
                    </div>

                    <Link
                      to={`/order-tracking/${order.id}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: '#143420',
                        color: '#FFFFFF',
                        textDecoration: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}
                    >
                      <Eye size={13} />
                      <span>Track Order</span>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Saved Addresses */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E9EDE5',
              borderRadius: '16px',
              padding: '2rem'
            }}
          >
            <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#143420' }}>
              <MapPin size={18} color="#B99A55" />
              <span>Saved Addresses</span>
            </h3>

            {!isEditingAddress ? (
              hasSavedAddress ? (
                <div>
                  <p style={{ fontSize: '0.92rem', lineHeight: '1.6', margin: '0 0 1.5rem 0', color: '#242824' }}>
                    <strong>Street:</strong> {user.address.street}<br />
                    <strong>City:</strong> {user.address.city}<br />
                    <strong>ZIP Code:</strong> {user.address.zip}<br />
                    <strong>Country:</strong> {user.address.country}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsEditingAddress(true)}
                    style={{
                      background: 'none',
                      border: '1px solid #143420',
                      color: '#143420',
                      padding: '0.55rem 1.25rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Edit Address
                  </button>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '0.92rem', color: '#242824', opacity: 0.75, margin: '0 0 1.25rem 0' }}>
                    No address saved yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsEditingAddress(true)}
                    style={{
                      background: '#143420',
                      color: '#FFFFFF',
                      border: '1px solid #143420',
                      padding: '0.65rem 1.25rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Add New Address
                  </button>
                </div>
              )
            ) : (
              <form onSubmit={handleAddressSave} style={{ display: 'grid', gap: '1rem' }}>
                <div className="form-group">
                  <label style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'block', color: '#143420' }}>Street</label>
                  <input type="text" value={street} onChange={(e) => setStreet(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E9EDE5', borderRadius: '6px', background: '#FAF9F5', color: '#242824' }} />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'block', color: '#143420' }}>City</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E9EDE5', borderRadius: '6px', background: '#FAF9F5', color: '#242824' }} />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'block', color: '#143420' }}>ZIP Code</label>
                  <input type="text" value={zip} onChange={(e) => setZip(e.target.value)} required style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E9EDE5', borderRadius: '6px', background: '#FAF9F5', color: '#242824' }} />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'block', color: '#143420' }}>Country</label>
                  <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E9EDE5', borderRadius: '6px', background: '#FAF9F5', color: '#242824' }}>
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Germany">Germany</option>
                    <option value="Canada">Canada</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button type="submit" style={{ flexGrow: 1, background: '#143420', color: '#FFFFFF', border: '1px solid #143420', padding: '0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem' }}>
                    Save
                  </button>
                  <button type="button" onClick={() => setIsEditingAddress(false)} style={{ flexGrow: 1, background: '#FAF9F5', color: '#242824', border: '1px solid #E9EDE5', padding: '0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem' }}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default Account;
