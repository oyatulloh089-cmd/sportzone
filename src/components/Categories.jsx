import { CATEGORIES, PRODUCTS, onImgError } from "../data.js";
import { ArrowUpRight, Zap } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function Categories({ onSelect }) {
  return (
    <section className="section categories" id="categories">
      <div className="container">
        <div className="section-head-row">
          <Reveal className="section-head">
            <span className="kicker">Toifalar</span>
            <h2 className="h2">O'z yo'nalishingizni tanlang</h2>
            <p className="lead">
              Har bir sport turi uchun mutaxassislar tomonidan saralangan
              professional jihozlar.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <a href="#shop" className="link-arrow">
              Barcha mahsulotlar
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>

        <div className="cat-grid">
          {CATEGORIES.map((category, index) => {
            const count = PRODUCTS.filter(
              (product) => product.category === category.name
            ).length;
            return (
              <Reveal
                key={category.name}
                delay={index * 60}
                className={index === 0 ? "cat-reveal big" : "cat-reveal"}
              >
                <button
                  type="button"
                  className={`cat-card ${index === 0 ? "big" : ""}`}
                  onClick={() => onSelect(category.name)}
                  aria-label={`${category.name} mahsulotlarini ko'rish`}
                >
                  <span className="cat-media">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      onError={onImgError}
                    />
                  </span>
                  <span className="cat-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                  <span className="cat-content">
                    <span className="cat-name">{category.name}</span>
                    <span className="cat-count">{count} mahsulot</span>
                  </span>
                </button>
              </Reveal>
            );
          })}

          <Reveal delay={CATEGORIES.length * 60} className="cat-reveal promo">
            <a href="#shop" className="cat-promo">
              <span className="cat-promo-icon">
                <Zap size={17} />
              </span>
              <span>
                <span className="cat-promo-title">
                  Barchasi
                  <br />
                  bir joyda
                </span>
                <span className="cat-promo-sub">350+ mahsulotni ko'rish</span>
              </span>
              <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
