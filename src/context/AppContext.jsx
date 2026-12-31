import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialProducts = [
  {
    id: 1,
    name: "Golden Elixir",
    subtitle: "Enriched with Natural Curcumin",
    range: "30 SACHETS × 2G",
    category: ["Daily Wellness", "Curcumin Blend"],
    format: "2g Sachets",
    intensity: "Daily Ritual",
    price: 600,
    priceLabel: "₹600",
    bgColor: "#B99A55",
    image: "/products/golden-elixir-box.webp",
    hoverImage: "/products/golden-elixir-sachets.webp",
    description: "Natural curcumin wellness supplement crafted in 2g single-serve sachets, 30 sachets per box (60g net weight).",
    ingredients: "Turmeric extract, ginger, black pepper, cardamom and cinnamon.",
    servingSize: "1 Sachet (2g) daily in warm water or milk",
    servings: "30 Sachets × 2g | 60g",
    facts: [
      { name: "Turmeric Extract", amount: "2g Blend", dv: "Botanical" },
      { name: "Ginger", amount: "Included", dv: "Botanical" },
      { name: "Black Pepper", amount: "Included", dv: "Botanical" },
      { name: "Cardamom", amount: "Included", dv: "Botanical" },
      { name: "Cinnamon", amount: "Included", dv: "Botanical" }
    ],
    certifications: ["2g Pre-Measured Sachets", "30 Sachets Per Box"],
    stock: 100,
    flavors: ["Original Spice Blend"],
    sizes: ["30 Sachets × 2g | 60g"]
  },
  {
    id: 4,
    name: "Curcumin Gummies",
    subtitle: "Supports Immunity & Wellness",
    tagline: "Your daily curcumin, in a chewy bite.",
    description: "An easy way to add curcumin to your routine, with no powder to mix.",
    highlights: ["Sugar-free", "On-the-go", "No preparation"],
    sugarFree: true,
    price: 600, // Placeholder — replace with final price
    priceLabel: "₹600",
    packSize: "60 Vegetarian Gummies",
    image: "/products/curcumin-gummies.jpg",
    hoverImage: "/products/curcumin-gummies.jpg",
    servings: "60 Vegetarian Gummies",
    flavors: ["Original"],
    sizes: ["60 Vegetarian Gummies"],
    stock: 100
  },
  {
    id: 5,
    name: "Seabuckthorn Biotin Gummies",
    subtitle: "For Hair, Skin & Nails Strength",
    tagline: "Berry goodness with biotin.",
    description: "Seabuckthorn and biotin in one gummy, for your everyday hair and skin care routine.",
    highlights: ["Contains biotin and seabuckthorn", "Sugar-free"],
    ingredients: "Contains biotin and seabuckthorn (sugar-free).",
    sugarFree: true,
    price: 600, // Placeholder — replace with final price
    priceLabel: "₹600",
    packSize: "60 Vegetarian Gummies",
    image: "/products/seabuckthorn-biotin-gummies.jpg",
    hoverImage: "/products/seabuckthorn-biotin-gummies.jpg",
    servings: "60 Vegetarian Gummies",
    flavors: ["Original"],
    sizes: ["60 Vegetarian Gummies"],
    stock: 100
  },
  {
    id: 6,
    name: "Acidity Relief Gummies",
    subtitle: "Fast-Acting Digestive Support",
    tagline: "A chewable option for after meals.",
    description: "A convenient gummy made with your digestive comfort in mind.",
    highlights: ["Easy to carry", "No water needed", "Sugar-free"],
    sugarFree: true,
    price: 600, // Placeholder — replace with final price
    priceLabel: "₹600",
    packSize: "60 Vegetarian Gummies",
    image: "/products/acidity-relief-gummies.jpg",
    hoverImage: "/products/acidity-relief-gummies.jpg",
    servings: "60 Vegetarian Gummies",
    flavors: ["Original"],
    sizes: ["60 Vegetarian Gummies"],
    stock: 100
  },
  {
    id: 7,
    name: "Acidity Relief Powder",
    subtitle: "Natural & Fast-Acting",
    tagline: "Mix, sip, feel at ease.",
    description: "A simple drink mix made with your digestive comfort in mind.",
    highlights: ["Quick to prepare", "Sugar-free"],
    sugarFree: true,
    price: 600, // Placeholder — replace with final price
    priceLabel: "₹600",
    packSize: "15 Single-Serve Sachets",
    image: "/products/acidity-relief-powder.jpg",
    hoverImage: "/products/acidity-relief-powder.jpg",
    servings: "15 Single-Serve Sachets",
    flavors: ["Original"],
    sizes: ["15 Single-Serve Sachets"],
    stock: 100
  }
];

export const AppProvider = ({ children }) => {
  useEffect(() => {
    localStorage.removeItem('rv_theme');
    localStorage.removeItem('form6_theme');
    document.body.classList.remove('theme-core', 'theme-prime', 'theme-dark');
    document.body.classList.add('theme-white');
  }, []);

  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('rv_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('rv_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('rv_orders');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(o => o.id !== 'RV-10001') : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('rv_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.loggedIn && parsed.email !== 'prototype@rvnutrifoods.example') {
        return { ...parsed, role: 'Customer' };
      }
    }
    return {
      loggedIn: false,
      name: "",
      email: "",
      role: "Customer",
      address: null
    };
  });

  const [activeCoupon, setActiveCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  const coupons = {
    "RVPROTOTYPE": 0.10
  };

  useEffect(() => {
    localStorage.setItem('rv_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('rv_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('rv_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('rv_user', JSON.stringify(user));
  }, [user]);

  const addCartItem = (product, quantity = 1, flavor = "", size = "") => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item =>
        item.product.id === product.id &&
        item.flavor === flavor &&
        item.size === size
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        return [...prev, { product, quantity, flavor, size }];
      }
    });
  };

  const removeCartItem = (productId, flavor = "", size = "") => {
    setCart(prev => prev.filter(item =>
      !(item.product.id === productId && item.flavor === flavor && item.size === size)
    ));
  };

  const updateCartItemQty = (productId, qty, flavor = "", size = "") => {
    if (qty <= 0) {
      removeCartItem(productId, flavor, size);
      return;
    }
    setCart(prev => prev.map(item =>
      (item.product.id === productId && item.flavor === flavor && item.size === size)
        ? { ...item, quantity: qty }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  const applyCoupon = (code) => {
    const normalizedCode = code.toUpperCase().trim();
    if (coupons[normalizedCode] !== undefined) {
      setActiveCoupon({
        code: normalizedCode,
        discount: coupons[normalizedCode]
      });
      setCouponError("");
      return true;
    } else {
      setCouponError("Invalid promo code.");
      return false;
    }
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    setCouponError("");
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  const updateProductStock = (productId, newStock) => {
    setProducts(prev => prev.map(prod =>
      prod.id === productId ? { ...prod, stock: Math.max(0, newStock) } : prod
    ));
  };

  const adjustInventory = (productId, amount) => {
    setProducts(prev => prev.map(prod =>
      prod.id === productId ? { ...prod, stock: Math.max(0, prod.stock + amount) } : prod
    ));
  };

  // Role elevation is restricted to server-side authorization; clients remain Customer
  const updateUserRole = () => {
    setUser(prev => ({ ...prev, role: 'Customer' }));
  };

  const updateUserDetails = (details) => {
    setUser(prev => ({ ...prev, ...details, role: 'Customer' }));
  };

  const logOut = () => {
    setUser({ loggedIn: false, name: "", email: "", role: "Customer", address: null });
    clearCart();
  };

  const logIn = (email, _password, name) => {
    const cleanEmail = (email || "").trim();
    const displayName = (name || "").trim() || (cleanEmail ? cleanEmail.split('@')[0] : "Customer");
    setUser({
      loggedIn: true,
      name: displayName,
      email: cleanEmail,
      role: "Customer",
      address: null
    });
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: `RV-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      customerName: orderData.name,
      email: orderData.email,
      items: cart.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        flavor: item.flavor,
        size: item.size
      })),
      subtotal: orderData.subtotal,
      shipping: orderData.shipping,
      tax: orderData.tax,
      total: orderData.total,
      couponCode: activeCoupon ? activeCoupon.code : "",
      discount: orderData.discount || 0,
      address: orderData.address,
      status: "Prototype Order Placed",
      trackingNo: `RV-DEMO-${Math.floor(100000 + Math.random() * 900000)}`
    };

    cart.forEach(item => {
      adjustInventory(item.product.id, -item.quantity);
    });

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <AppContext.Provider value={{
      products,
      cart,
      wishlist,
      orders,
      user,
      activeCoupon,
      couponError,
      addCartItem,
      removeCartItem,
      updateCartItemQty,
      clearCart,
      applyCoupon,
      removeCoupon,
      toggleWishlist,
      clearWishlist,
      updateProductStock,
      adjustInventory,
      updateUserRole,
      updateUserDetails,
      logIn,
      logOut,
      placeOrder,
      updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};
