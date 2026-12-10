import { Check, Heart } from "./Icons.jsx";

export default function Toasts({ toasts }) {
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div className="toast" key={toast.id}>
          <span className="toast-icon">
            {toast.icon === "heart" ? (
              <Heart size={15} filled />
            ) : (
              <Check size={15} />
            )}
          </span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
