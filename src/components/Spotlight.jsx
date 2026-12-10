import { useEffect, useState } from "react";
import { formatPrice, onImgError } from "../data.js";
import { ArrowRight, Check, Truck } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

function getDeadline() {
  const now = new Date();
  const target = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(23, 59, 59, 999);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 7);
  }
  return target.getTime();
}

const pad = (value) => String(value).padStart(2, "0");

export default function Spotlight({ product, onAdd, onQuickView }) {
  const [left, setLeft] = useState(() => Math.max(0, getDeadline() - Date.now()));

  useEffect(() => {
    const id = setInterval(() => {
      setLeft(Math.max(0, getDeadline() - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const totalSeconds = Math.floor(left / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const cells = [
    { num: pad(days), label: "Kun" },
    { num: pad(hours), label: "Soat" },
    { num: pad(minutes), label: "Daqiqa" },
    { num: pad(seconds), label: "Soniya" },
  ];

  return (
    <section className="section drop" id="drop">
      <div className="container">
        <Reveal>
          <div className="drop-panel">
            <div className="drop-media">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={onImgError}
              />
              <span className="drop-stamp">
                −24%
                <small>CHEGIRMA</small>
              </span>
            </div>

            <div className="drop-body">
              <span className="kicker">Hafta tanlovi</span>
              <h2 className="drop-title">
                AirStrike Pro bilan
                <br />
                chegaradan oshing.
              </h2>
              <p className="drop-desc">
                Futbol maydoni uchun yaratilgan yengil krossovka. Flyknit ustki
                qatlam nafas oladi, React ko'pik esa har bir qadamda energiya
                qaytaradi.
              </p>

              <div className="drop-features">
                <span className="drop-feature">
                  <Check size={15} /> 24% chegirma faqat shu hafta
                </span>
                <span className="drop-feature">
                  <Truck size={15} /> Bepul yetkazib berish
                </span>
                <span className="drop-feature">
                  <Check size={15} /> 30 kunlik qaytarish kafolati
                </span>
              </div>

              <div className="cd-wrap">
                <span className="cd-title">Taklif tugashiga</span>
                <div className="countdown">
                  {cells.map((cell) => (
                    <div className="cd-cell" key={cell.label}>
                      <span className="cd-num">{cell.num}</span>
                      <span className="cd-label">{cell.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="drop-buy">
                <div className="drop-price">
                  <strong>{formatPrice(product.price)}</strong>
                  <span>{formatPrice(product.oldPrice)}</span>
                </div>
                <div className="drop-cta">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onAdd(product, 1, "42")}
                  >
                    Savatga qo'shish
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => onQuickView(product)}
                  >
                    Batafsil
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
