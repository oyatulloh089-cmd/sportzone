import { FREE_SHIPPING, formatPrice, onImgError } from "../data.js";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash,
  Truck,
  X,
} from "./Icons.jsx";

export default function CartDrawer({
  open,
  items,
  subtotal,
  shipping,
  total,
  onClose,
  onQty,
  onRemove,
  onCheckout,
  onBrowse,
}) {
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div
      className={`overlay ${open ? "is-open" : ""}`}
      onClick={onClose}
      aria-hidden={!open}
    >
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Xarid savati"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-head">
          <div className="drawer-title">
            <ShoppingBag size={19} />
            Savat
            {count > 0 && <span className="count-pill">{count}</span>}
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Savatni yopish"
          >
            <X size={18} />
          </button>
        </div>

        {items.length > 0 && (
          <div className="ship-meter">
            <div className="ship-text">
              {remaining > 0 ? (
                <>
                  <Truck size={15} />
                  <span>
                    Bepul yetkazishga{" "}
                    <strong>{formatPrice(remaining)}</strong> qoldi
                  </span>
                </>
              ) : (
                <>
                  <Check size={15} />
                  <span>Bepul yetkazib berish faollashtirildi!</span>
                </>
              )}
            </div>
            <div className="ship-bar">
              <div className="ship-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="ce-icon">
              <ShoppingBag size={28} />
            </span>
            <h3>Savat hozircha bo'sh</h3>
            <p>
              O'zingizga yoqqan mahsulotni tanlang va savatga qo'shing — biz
              qolganini o'zimiz hal qilamiz.
            </p>
            <button type="button" className="btn btn-primary" onClick={onBrowse}>
              Xaridni boshlash
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.key}>
                  <img
                    className="ci-img"
                    src={item.image}
                    alt={item.name}
                    onError={onImgError}
                  />
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-meta">
                      {item.category}
                      {item.size ? ` · ${item.size} o'lcham` : ""}
                    </div>
                    <div className="ci-bottom">
                      <div className="qty">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onQty(item.key, -1)}
                          aria-label="Miqdorni kamaytirish"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-num">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onQty(item.key, 1)}
                          aria-label="Miqdorni oshirish"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="ci-price">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="ci-remove"
                    onClick={() => onRemove(item.key)}
                    aria-label={`${item.name} ni savatdan olib tashlash`}
                  >
                    <Trash size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-foot">
              <div className="cart-row">
                <span>Mahsulotlar</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-row">
                <span>Yetkazib berish</span>
                <span>{shipping === 0 ? "Bepul" : formatPrice(shipping)}</span>
              </div>
              <div className="cart-row total">
                <span>Jami</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button
                type="button"
                className="btn btn-primary checkout-btn"
                onClick={onCheckout}
              >
                Buyurtmani rasmiylashtirish
                <ArrowRight size={16} />
              </button>
              <span className="cart-note">
                <ShieldCheck size={13} /> Xavfsiz to'lov · 30 kunlik kafolat
              </span>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
