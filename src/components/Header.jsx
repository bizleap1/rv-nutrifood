import { useState, useEffect, useContext, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, ShoppingBag, Menu, X, Plus, Minus, Trash2, Shield, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../context/AppContext';

const shopMenuProducts = [
  {
    id: 'golden-elixir',
    name: 'Golden Elixir',
    to: '/product/1'
  },
  {
    id: 'coming-soon-curcumin-gummies',
    name: 'Curcumin Gummies',
    to: '/shop#coming-soon-curcumin-gummies'
  },
  {
    id: 'coming-soon-seabuckthorn-biotin-gummies',
    name: 'Seabuckthorn Biotin Gummies',
    to: '/shop#coming-soon-seabuckthorn-biotin-gummies'
  },
  {
    id: 'coming-soon-acidity-relief-gummies',
    name: 'Acidity Relief Gummies',
    to: '/shop#coming-soon-acidity-relief-gummies'
  },
  {
    id: 'coming-soon-acidity-relief-powder',
    name: 'Acidity Relief Powder',
    to: '/shop#coming-soon-acidity-relief-powder'
  }
];

const Header = () => {
  const { cart, removeCartItem, updateCartItemQty, clearCart, user, updateUserRole } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();

  const isSolidPage = ['/subscribe', '/checkout', '/account', '/admin', '/blog', '/legal'].some(path => location.pathname.startsWith(path));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerState, setHeaderState] = useState(isSolidPage ? 'solid' : 'transparent');
  const [cartOpen, setCartOpen] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const shopCloseTimer = useRef(null);

  const openShopMenu = () => {
    if (shopCloseTimer.current) {
      window.clearTimeout(shopCloseTimer.current);
      shopCloseTimer.current = null;
    }
    setShopMenuOpen(true);
  };

  const scheduleCloseShopMenu = () => {
    if (shopCloseTimer.current) window.clearTimeout(shopCloseTimer.current);
    shopCloseTimer.current = window.setTimeout(() => {
      setShopMenuOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (shopCloseTimer.current) window.clearTimeout(shopCloseTimer.current);
    };
  }, []);

  // Close mobile menu on resize back to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when menu or cart is open
  useEffect(() => {
    if (mobileOpen || cartOpen) {
      document.body.classList.add('no-scroll');
      document.documentElement.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
      document.documentElement.classList.remove('no-scroll');
    }
    return () => {
      document.body.classList.remove('no-scroll');
      document.documentElement.classList.remove('no-scroll');
    };
  }, [mobileOpen, cartOpen]);

  // Sync header solid state on route change
  useEffect(() => {
    if (window.scrollY < 50) {
      const isSolid = ['/subscribe', '/checkout', '/account', '/admin', '/blog', '/legal'].some(path => location.pathname.startsWith(path));
      setHeaderState(isSolid ? 'solid' : 'transparent');
    }
  }, [location.pathname]);

  // Scroll handler for transparent vs solid header
  useEffect(() => {
    const handleScroll = () => {
      if (mobileOpen || cartOpen) return;
      const currentScrollY = window.scrollY;
      const isSolidPath = ['/subscribe', '/checkout', '/account', '/admin', '/blog', '/legal'].some(path => location.pathname.startsWith(path));

      if (currentScrollY < 50) {
        setHeaderState(isSolidPath ? 'solid' : 'transparent');
      } else {
        setHeaderState('solid');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, mobileOpen, cartOpen]);

  // Listen for ESC key to close cart & shop dropdown
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setShopMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const totalCartQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + ((item.product.price || 600) * item.quantity), 0);

  const navLinks = [
    { href: '/', label: 'HOME' },
    { href: '/shop', label: 'SHOP' },
    { href: '/science', label: 'INGREDIENTS' },
    { href: '/about-contact', label: 'ABOUT US' },
  ];

  return (
    <>
      {/* Admin Panel Floating Bar */}
      {user && user.loggedIn && user.role === 'Administrator' && (
        <div className="admin-status-bar">
          <div className="admin-status-bar-container container">
            <div className="admin-status-info">
              <Shield size={14} className="admin-shield" />
              <span>Logged in as <strong>Administrator</strong></span>
            </div>
            <div className="admin-status-actions">
              <Link to="/admin" className="admin-link-btn">Go to Dashboard</Link>
              <button
                className="admin-toggle-role-btn"
                onClick={() => {
                  updateUserRole('Customer');
                  navigate('/');
                }}
              >
                Switch to Customer View
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className={`header-wrapper ${mobileOpen || shopMenuOpen ? 'solid' : headerState} ${shopMenuOpen ? 'mega-open' : ''}`}
        onMouseLeave={scheduleCloseShopMenu}
      >
        <header className="header container">
          <Link to="/" className="header-logo" aria-label="RV Nutrifoods home" style={{ textDecoration: 'none' }}>
            <img src="/brand/rv-logo.png" alt="RV Nutrifoods" className="navbar-brand-logo" />
          </Link>

          <nav className="header-nav" aria-label="Main navigation">
            {navLinks.map(link => {
              if (link.href === '/shop') {
                return (
                  <div
                    key={link.href}
                    className="shop-nav-trigger-wrap"
                    onMouseEnter={openShopMenu}
                    onMouseLeave={scheduleCloseShopMenu}
                  >
                    <Link
                      to={link.href}
                      className={`shop-nav-trigger ${location.pathname === link.href ? 'active-nav-link' : ''}`}
                      aria-expanded={shopMenuOpen}
                      aria-haspopup="true"
                      onFocus={openShopMenu}
                      onClick={() => setShopMenuOpen(false)}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={14}
                        className={`shop-nav-chevron ${shopMenuOpen ? 'is-open' : ''}`}
                        aria-hidden="true"
                      />
                    </Link>

                    <AnimatePresence>
                      {shopMenuOpen && (
                        <motion.div
                          className="shop-mega-panel"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          onMouseEnter={openShopMenu}
                          onMouseLeave={scheduleCloseShopMenu}
                          role="menu"
                          aria-label="Shop products"
                        >
                          <div className="shop-mega-head">
                            <span className="shop-mega-eyebrow">Our Products</span>
                          </div>
                          <div className="shop-mega-grid">
                            {shopMenuProducts.map((item) => (
                              <Link
                                key={item.id}
                                to={item.to}
                                className="shop-mega-link"
                                role="menuitem"
                                onClick={() => setShopMenuOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                          <Link
                            to="/shop"
                            className="shop-mega-all-link"
                            onClick={() => setShopMenuOpen(false)}
                          >
                            View All Products
                            <ArrowRight size={13} />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={location.pathname === link.href ? 'active-nav-link' : ''}
                  onMouseEnter={scheduleCloseShopMenu}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-icons">
            <button className="icon-btn" aria-label="Account" onClick={() => navigate('/account')}>
              <User size={20} />
            </button>
            <button className="icon-btn cart-icon-button" aria-label={`Cart (${totalCartQty} items)`} onClick={() => setCartOpen(true)}>
              <ShoppingBag size={20} />
              {totalCartQty > 0 && <span className="cart-badge">{totalCartQty}</span>}
            </button>
            <button
              className="icon-btn mobile-menu-btn mobile-only"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(prev => !prev)}
              style={{ marginLeft: '0.5rem' }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <>
          <div className="mobile-nav-backdrop" onClick={() => setMobileOpen(false)} style={{ position: 'fixed', top: 'var(--header-height)', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 89, backdropFilter: 'blur(4px)', touchAction: 'none' }} />
          <nav className="mobile-nav" aria-label="Mobile navigation" style={{ paddingTop: '1.5rem' }}>
            <ul>
              {navLinks.map(link => {
                if (link.href === '/shop') {
                  return (
                    <li key={link.href}>
                      <div className="mobile-shop-row">
                        <Link to={link.href} onClick={() => setMobileOpen(false)}>
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          className="mobile-shop-toggle"
                          aria-label="Toggle product list"
                          aria-expanded={mobileShopOpen}
                          onClick={() => setMobileShopOpen(prev => !prev)}
                        >
                          <ChevronDown size={18} className={`shop-nav-chevron ${mobileShopOpen ? 'is-open' : ''}`} />
                        </button>
                      </div>
                      {mobileShopOpen && (
                        <ul className="mobile-shop-sublist">
                          {shopMenuProducts.map(item => (
                            <li key={item.id}>
                              <Link
                                to={item.to}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileShopOpen(false);
                                }}
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }
                return (
                  <li key={link.href}>
                    <Link to={link.href} onClick={() => setMobileOpen(false)}>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              {user && user.loggedIn && user.role === 'Administrator' && (
                <li><Link to="/admin" onClick={() => setMobileOpen(false)}>Admin Panel</Link></li>
              )}
            </ul>
          </nav>
        </>
      )}

      {/* Sliding Cart Drawer */}
      {cartOpen && (
        <div className="cart-drawer-overlay">
          <div className="cart-drawer-backdrop" onClick={() => setCartOpen(false)} />
          <div className="cart-drawer-content">
            <div className="cart-drawer-header">
              <h3>Your Cart ({totalCartQty})</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {cart.length > 0 && (
                  <button onClick={clearCart} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem', opacity: 0.7, textDecoration: 'underline', color: 'inherit' }}>
                    Remove All
                  </button>
                )}
                <button className="cart-drawer-close" aria-label="Close cart" onClick={() => setCartOpen(false)}>
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="cart-drawer-body">
              {cart.length === 0 ? (
                <div className="empty-cart-message">
                  <ShoppingBag size={48} strokeWidth={1.2} />
                  <p>Your cart is empty.</p>
                  <Link to="/shop" className="btn btn-primary" onClick={() => setCartOpen(false)}>
                    Shop Our Range
                  </Link>
                </div>
              ) : (
                <div className="cart-drawer-items">
                  {cart.map((item, idx) => (
                    <div className="cart-drawer-item" key={`${item.product.id}-${item.flavor}-${item.size}-${idx}`}>
                      <div className="cart-item-img-container" style={{ border: '1px solid #E9EDE5' }}>
                        <img loading="lazy" src={item.product.image} alt={item.product.name} />
                      </div>
                      <div className="cart-item-info">
                        <span className="cart-item-range-badge">{item.product.range}</span>
                        <h4>{item.product.name}</h4>
                        {item.flavor && <p className="cart-item-variant">{item.flavor}</p>}
                        {item.size && <p className="cart-item-variant">{item.size}</p>}
                        <span className="cart-item-price">₹{((item.product.price || 600) * item.quantity).toLocaleString('en-IN')}</span>

                        <div className="cart-item-controls">
                          <div className="qty-control">
                            <button onClick={() => updateCartItemQty(item.product.id, item.quantity - 1, item.flavor, item.size)} aria-label="Decrease quantity">
                              <Minus size={12} />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateCartItemQty(item.product.id, item.quantity + 1, item.flavor, item.size)} aria-label="Increase quantity">
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            className="cart-item-remove-btn"
                            onClick={() => removeCartItem(item.product.id, item.flavor, item.size)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <strong>₹{cartSubtotal.toLocaleString('en-IN')}</strong>
                </div>
                <p className="cart-tax-shipping-note">Shipping (₹49) calculated at checkout.</p>
                <button
                  className="btn btn-primary cart-checkout-btn"
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                >
                  Proceed to Checkout
                </button>
                <button className="cart-continue-shopping" onClick={() => setCartOpen(false)}>
                  Or Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
