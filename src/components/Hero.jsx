import { onImgError } from "../data.js";
import { ArrowRight, ArrowUpRight, Star, Truck, Zap } from "./Icons.jsx";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <span className="glow glow-a" />
        <span className="glow glow-b" />
        <span className="hero-grid" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            2026 yangi kolleksiya — Drop 01
          </span>

          <h1 className="hero-title">
            Harakatda
            <br />
            <span className="outline">kuch</span>{" "}
            <span className="accent">bor.</span>
          </h1>

          <p className="hero-sub">
            Professional sportchilar uchun yaratilgan jihozlar. Engil, chidamli
            va har bir harakatga moslashgan — o'z limitlaringizni qayta yozing.
          </p>

          <div className="hero-cta">
            <a href="#shop" className="btn btn-primary">
              Xaridni boshlash
              <ArrowRight size={17} />
            </a>
            <a href="#drop" className="btn btn-ghost">
              Hafta tanlovi
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>12k+</strong>
              <span>Faol sportchi</span>
            </div>
            <div className="hero-stat">
              <strong>350+</strong>
              <span>Mahsulot turi</span>
            </div>
            <div className="hero-stat">
              <strong>4.9 / 5</strong>
              <span>O'rtacha reyting</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="stage-halo" aria-hidden="true" />

          <div className="hero-card">
            <img
              src={HERO_IMAGE}
              alt="AirStrike Pro sport krossovkasi"
              onError={onImgError}
              fetchPriority="high"
            />
            <span className="hero-card-tag">Drop 01 / 2026</span>
            <div className="hero-card-caption">
              <div>
                <strong>AirStrike Pro</strong>
                <span>Futbol · 42–45 o'lcham</span>
              </div>
              <span className="cc-price">1 290 000</span>
            </div>
          </div>

          <div className="float-card float-a">
            <span className="float-icon">
              <Truck size={17} />
            </span>
            <div>
              <strong>Bepul yetkazish</strong>
              <span>1 mln so'mdan</span>
            </div>
          </div>

          <div className="float-card float-b">
            <span className="float-icon">
              <Star size={16} />
            </span>
            <div>
              <strong>4.9 / 5 reyting</strong>
              <span>2 400+ sharh</span>
            </div>
          </div>

          <div className="spin-badge" aria-hidden="true">
            <svg className="ring" viewBox="0 0 120 120">
              <defs>
                <path
                  id="badge-circle"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath href="#badge-circle">
                  SPORTZONE · MOVE BEYOND ·
                </textPath>
              </text>
            </svg>
            <Zap size={22} strokeWidth={2.2} />
          </div>
        </div>
      </div>

      <a href="#categories" className="scroll-cue" aria-label="Pastga aylantirish">
        <span>Scroll</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}
