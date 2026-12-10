import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Telegram,
  Instagram,
  Youtube,
  X,
  Zap,
} from "./Icons.jsx";

const LINKS = [
  { label: "Bosh sahifa", href: "#home", num: "01" },
  { label: "Do'kon", href: "#shop", num: "02" },
  { label: "Toifalar", href: "#categories", num: "03" },
  { label: "Hafta tanlovi", href: "#drop", num: "04" },
  { label: "Aloqa", href: "#contact", num: "05" },
];

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onSearch,
  onWishlist,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`nav-shell ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner glass">
          <a href="#home" className="brand" aria-label="SPORTZONE bosh sahifa">
            <span className="brand-mark">
              <Zap size={17} strokeWidth={2.2} />
            </span>
            <span className="brand-name">
              SPORT<span className="brand-accent">ZONE</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Asosiy navigatsiya">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn nav-search"
              aria-label="Mahsulot qidirish"
              onClick={onSearch}
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={`Sevimli mahsulotlar, ${wishlistCount} ta`}
              onClick={onWishlist}
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="badge-dot" aria-hidden="true">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={`Savatni ochish, ${cartCount} ta mahsulot`}
              onClick={onOpenCart}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="badge-dot" aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>
            <a href="#shop" className="btn btn-primary nav-cta">
              Xarid qilish
              <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="icon-btn burger"
              aria-label="Menyuni ochish"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <div className="mobile-head">
          <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">
              <Zap size={17} strokeWidth={2.2} />
            </span>
            <span className="brand-name">
              SPORT<span className="brand-accent">ZONE</span>
            </span>
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-label="Menyuni yopish"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-links" aria-label="Mobil navigatsiya">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>{link.num}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mobile-foot">
          <a href="tel:+998712001234" className="footer-link">
            +998 71 200 12 34
          </a>
          <div className="mobile-socials">
            <a href="#contact" aria-label="Telegram" className="social-btn">
              <Telegram size={16} />
            </a>
            <a href="#contact" aria-label="Instagram" className="social-btn">
              <Instagram size={16} />
            </a>
            <a href="#contact" aria-label="YouTube" className="social-btn">
              <Youtube size={16} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
