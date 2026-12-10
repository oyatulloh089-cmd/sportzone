import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FREE_SHIPPING, PRODUCTS, SHIPPING_FEE } from "./data.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Categories from "./components/Categories.jsx";
import Shop from "./components/Shop.jsx";
import Spotlight from "./components/Spotlight.jsx";
import About from "./components/About.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import QuickView from "./components/QuickView.jsx";
import Toasts from "./components/Toasts.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState(() => readStorage("sz_cart", []));
  const [wishlist, setWishlist] = useState(() =>
    readStorage("sz_wishlist", [])
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [category, setCategory] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  const timers = useRef([]);

  useEffect(() => {
    try {
      localStorage.setItem("sz_cart", JSON.stringify(cart));
    } catch {
      /* storage unavailable */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("sz_wishlist", JSON.stringify(wishlist));
    } catch {
      /* storage unavailable */
    }
  }, [wishlist]);

  useEffect(
    () => () => {
      timers.current.forEach((id) => clearTimeout(id));
    },
    []
  );

  const pushToast = useCallback((message, icon = "check") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, icon }]);
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
    timers.current.push(timer);
  }, []);

  const addToCart = useCallback(
    (product, qty = 1, size = null) => {
      const key = `${product.id}-${size ?? "std"}`;
      setCart((prev) => {
        const exists = prev.find((item) => item.key === key);
        if (exists) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item
          );
        }
        return [...prev, { key, id: product.id, qty, size }];
      });
      pushToast(`${product.name} savatga qo'shildi`);
    },
    [pushToast]
  );

  const toggleWishlist = useCallback(
    (product) => {
      const exists = wishlist.includes(product.id);
      setWishlist((prev) =>
        exists
          ? prev.filter((id) => id !== product.id)
          : [...prev, product.id]
      );
      pushToast(
        exists
          ? `${product.name} sevimlilardan olib tashlandi`
          : `${product.name} sevimlilarga qo'shildi`,
        "heart"
      );
    },
    [wishlist, pushToast]
  );

  const updateQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = PRODUCTS.find((entry) => entry.id === item.id);
          return product
            ? { ...product, key: item.key, qty: item.qty, size: item.size }
            : null;
        })
        .filter(Boolean),
    [cart]
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const scrollToShop = () => {
    const target = document.getElementById("shop");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCategory = (name) => {
    setCategory(name);
    setOnlyWishlist(false);
    scrollToShop();
  };

  const handleNavSearch = () => {
    scrollToShop();
    setTimeout(() => {
      document.getElementById("shop-search")?.focus({ preventScroll: true });
    }, 520);
  };

  const handleNavWishlist = () => {
    setCategory("Barchasi");
    setOnlyWishlist(true);
    scrollToShop();
  };

  const handleBrowse = () => {
    setCartOpen(false);
    scrollToShop();
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setCart([]);
    setCartOpen(false);
    pushToast("Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz.");
  };

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setQuickView(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const locked = cartOpen || Boolean(quickView);
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, quickView]);

  return (
    <>
      <ScrollProgress />
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onSearch={handleNavSearch}
        onWishlist={handleNavWishlist}
      />

      <main>
        <Hero />
        <Marquee />
        <Categories onSelect={handleCategory} />
        <Shop
          products={PRODUCTS}
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          sort={sort}
          setSort={setSort}
          onlyWishlist={onlyWishlist}
          setOnlyWishlist={setOnlyWishlist}
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          onAdd={addToCart}
          onQuickView={setQuickView}
        />
        <Spotlight
          product={PRODUCTS[0]}
          onAdd={addToCart}
          onQuickView={setQuickView}
        />
        <About />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        onClose={() => setCartOpen(false)}
        onQty={updateQty}
        onRemove={removeItem}
        onCheckout={handleCheckout}
        onBrowse={handleBrowse}
      />

      {quickView && (
        <QuickView
          product={quickView}
          wishlisted={wishlist.includes(quickView.id)}
          onWishlist={toggleWishlist}
          onClose={() => setQuickView(null)}
          onAdd={addToCart}
        />
      )}

      <Toasts toasts={toasts} />
    </>
  );
}
