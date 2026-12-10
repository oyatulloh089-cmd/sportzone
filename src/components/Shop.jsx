import { useMemo } from "react";
import { CATEGORIES, formatPrice } from "../data.js";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";
import { ChevronDown, Heart, Search, X } from "./Icons.jsx";

const CATEGORY_NAMES = [
  "Barchasi",
  ...Array.from(new Set(CATEGORIES.map((item) => item.name))),
  "Tennis",
];

export default function Shop({
  products,
  category,
  setCategory,
  query,
  setQuery,
  sort,
  setSort,
  onlyWishlist,
  setOnlyWishlist,
  wishlist,
  onWishlist,
  onAdd,
  onQuickView,
}) {
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const byCategory = category === "Barchasi" || product.category === category;
      const byWishlist = !onlyWishlist || wishlist.includes(product.id);
      const byQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);
      return byCategory && byWishlist && byQuery;
    });

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.reviews - a.reviews);

    return sorted;
  }, [products, category, query, sort, onlyWishlist, wishlist]);

  const reset = () => {
    setCategory("Barchasi");
    setQuery("");
    setOnlyWishlist(false);
    setSort("popular");
  };

  return (
    <section className="section shop" id="shop">
      <div className="container">
        <Reveal className="section-head">
          <span className="kicker">Do'kon</span>
          <h2 className="h2">Trenddagi mahsulotlar</h2>
          <p className="lead">
            Haftaning eng ko'p sotilgan va eng yuqori baholangan tanlovlari.
            Filtrlardan foydalanib, o'zingizga mosini toping.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="chips">
            {CATEGORY_NAMES.map((name) => (
              <button
                key={name}
                type="button"
                className={`chip ${category === name ? "active" : ""}`}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
            <button
              type="button"
              className={`chip chip-wish ${onlyWishlist ? "active" : ""}`}
              onClick={() => setOnlyWishlist(!onlyWishlist)}
              aria-pressed={onlyWishlist}
            >
              <Heart size={13} filled={onlyWishlist} />
              Sevimlilar
              {wishlist.length > 0 && (
                <span className="chip-count">{wishlist.length}</span>
              )}
            </button>
          </div>
        </Reveal>

        <div className="shop-toolbar">
          <div className="shop-tools">
            <label className="search-field">
              <Search size={16} />
              <input
                id="shop-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Mahsulot qidirish..."
                aria-label="Mahsulot qidirish"
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setQuery("")}
                  aria-label="Qidiruvni tozalash"
                >
                  <X size={14} />
                </button>
              )}
            </label>

            <div className="sort-field">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Saralash tartibi"
              >
                <option value="popular">Ommabop</option>
                <option value="price-asc">Narx: arzon → qimmat</option>
                <option value="price-desc">Narx: qimmat → arzon</option>
                <option value="rating">Reyting bo'yicha</option>
              </select>
              <ChevronDown size={15} />
            </div>
          </div>
        </div>

        <div className="result-line">
          <span>
            {filtered.length} ta mahsulot
            {category !== "Barchasi" && ` · ${category}`}
            {onlyWishlist && " · sevimlilar"}
          </span>
          <span>
            {filtered.length > 0 &&
              `Eng arzon: ${formatPrice(
                Math.min(...filtered.map((item) => item.price))
              )}`}
          </span>
        </div>

        <div className="shop-grid">
          {filtered.map((product, index) => (
            <Reveal key={product.id} delay={Math.min(index * 55, 330)}>
              <ProductCard
                product={product}
                wishlisted={wishlist.includes(product.id)}
                onWishlist={onWishlist}
                onAdd={onAdd}
                onQuickView={onQuickView}
              />
            </Reveal>
          ))}

          {filtered.length === 0 && (
            <div className="empty">
              <span className="empty-icon">
                <Search size={24} />
              </span>
              <h3>Hech narsa topilmadi</h3>
              <p>
                Qidiruv so'zini o'zgartiring yoki filtrlarni tozalab, barcha
                mahsulotlarni ko'ring.
              </p>
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Filtrlarni tozalash
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
