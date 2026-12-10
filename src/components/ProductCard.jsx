import { useEffect, useRef, useState } from "react";
import { formatPrice, onImgError } from "../data.js";
import { ArrowUpRight, Check, Heart, Plus, Star } from "./Icons.jsx";

export default function ProductCard({
  product,
  wishlisted,
  onWishlist,
  onAdd,
  onQuickView,
}) {
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const defaultSize = product.sizes
    ? product.sizes[Math.floor(product.sizes.length / 2)]
    : null;

  const handleAdd = () => {
    onAdd(product, 1, defaultSize);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <article className="product-card" onMouseMove={handleMove}>
      <div className="pc-media">
        <button
          type="button"
          className="pc-open"
          onClick={() => onQuickView(product)}
          aria-label={`${product.name} haqida batafsil`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={onImgError}
          />
          <span className="pc-quick">
            Tez ko'rish
            <ArrowUpRight size={13} />
          </span>
        </button>

        {product.badge && (
          <span className={`pc-badge ${product.badgeType || ""}`}>
            {product.badge}
          </span>
        )}

        <button
          type="button"
          className={`pc-wish ${wishlisted ? "active" : ""}`}
          onClick={() => onWishlist(product)}
          aria-label={
            wishlisted ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"
          }
          aria-pressed={wishlisted}
        >
          <Heart size={15} filled={wishlisted} />
        </button>
      </div>

      <div className="pc-body">
        <span className="pc-cat">{product.category}</span>
        <h3 className="pc-name">{product.name}</h3>
        <div className="pc-rating">
          <Star size={13} />
          {product.rating}
          <span>({product.reviews} sharh)</span>
        </div>

        <div className="pc-bottom">
          <div className="pc-price">
            {formatPrice(product.price)}
            {product.oldPrice && (
              <span className="pc-old">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            type="button"
            className={`pc-add ${added ? "is-added" : ""}`}
            onClick={handleAdd}
            aria-label={`${product.name} savatga qo'shish`}
          >
            {added ? <Check size={17} /> : <Plus size={17} />}
          </button>
        </div>
      </div>
    </article>
  );
}
