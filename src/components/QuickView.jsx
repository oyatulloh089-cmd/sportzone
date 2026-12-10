import { useState } from "react";
import { formatPrice, onImgError } from "../data.js";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "./Icons.jsx";

export default function QuickView({
  product,
  wishlisted,
  onWishlist,
  onClose,
  onAdd,
}) {
  const [size, setSize] = useState(
    product.sizes ? product.sizes[Math.min(1, product.sizes.length - 1)] : null
  );
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    onAdd(product, qty, size);
    onClose();
  };

  return (
    <div className="modal-wrap is-open" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} haqida`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Oynani yopish"
        >
          <X size={18} />
        </button>

        <div className="qv-grid">
          <div className="qv-media">
            <img
              src={product.image}
              alt={product.name}
              onError={onImgError}
            />
            {product.badge && (
              <span className={`pc-badge ${product.badgeType || ""} qv-badge`}>
                {product.badge}
              </span>
            )}
          </div>

          <div className="qv-body">
            <span className="qv-cat">{product.category}</span>
            <h2 className="qv-title">{product.name}</h2>

            <div className="qv-rating-line">
              <span className="qv-stars">
                <Star size={14} />
                {product.rating}
              </span>
              <span>{product.reviews} ta sharh</span>
              <button
                type="button"
                className={`qv-wish ${wishlisted ? "active" : ""}`}
                onClick={() => onWishlist(product)}
                aria-pressed={wishlisted}
              >
                <Heart size={14} filled={wishlisted} />
                {wishlisted ? "Sevimlilarda" : "Sevimlilarga"}
              </button>
            </div>

            <div className="qv-price">
              <strong>{formatPrice(product.price)}</strong>
              {product.oldPrice && <span>{formatPrice(product.oldPrice)}</span>}
            </div>

            <p className="qv-desc">{product.desc}</p>

            <div className="qv-label">
              <span>{product.sizes ? "O'lcham tanlang" : "O'lcham"}</span>
              <span className="qv-stock">
                <span className="stock-dot" />
                Sotuvda mavjud
              </span>
            </div>

            {product.sizes ? (
              <div className="sizes">
                {product.sizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`size-btn ${size === item ? "active" : ""}`}
                    onClick={() => setSize(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            ) : (
              <div className="sizes">
                <span className="size-btn active">Universal</span>
              </div>
            )}

            <div className="qv-actions">
              <div className="qty">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="Miqdorni kamaytirish"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-num">{qty}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((value) => value + 1)}
                  aria-label="Miqdorni oshirish"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary qv-add"
                onClick={handleAdd}
              >
                <ShoppingBag size={16} />
                Savatga qo'shish
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="qv-ship">
              <Truck size={17} />
              <span>
                1 mln so'mdan yuqori buyurtmalarga bepul yetkazib berish.
              </span>
            </div>
            <span className="qv-guarantee">
              <ShieldCheck size={14} /> 30 kunlik qaytarish kafolati
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
