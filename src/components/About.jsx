import { useEffect, useRef, useState } from "react";
import { RotateCcw, ShieldCheck, Sparkles, Star, Truck, Users } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

function Counter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;

        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(value * eased);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const POINTS = [
  {
    icon: ShieldCheck,
    text: "100% original mahsulotlar va rasmiy kafolat",
  },
  {
    icon: Truck,
    text: "Toshkent bo'ylab 24 soat ichida yetkazib berish",
  },
  {
    icon: RotateCcw,
    text: "30 kunlik qaytarish va almashtirish siyosati",
  },
];

const STATS = [
  { icon: Users, value: 12, suffix: "k+", label: "Faol mijoz" },
  { icon: Sparkles, value: 350, suffix: "+", label: "Mahsulot turi" },
  { icon: ShieldCheck, value: 98, suffix: "%", label: "Mamnun mijozlar" },
  { icon: Star, value: 4.9, decimals: 1, suffix: "", label: "O'rtacha reyting" },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <span className="kicker">Biz haqimizda</span>
          <h2 className="h2">
            Sport — bu turmush
            <br />
            tarzi.
          </h2>
          <p className="lead">
            SPORTZONE 2019-yildan buyon O'zbekiston sportchilarini sifatli
            jihozlar bilan ta'minlab keladi. Biz shunchaki do'kon emas — har bir
            mashg'ulotda yoningizdagi hamkormiz.
          </p>

          <div className="about-list">
            {POINTS.map(({ icon: Icon, text }) => (
              <span className="about-item" key={text}>
                <span className="ai-icon">
                  <Icon size={16} />
                </span>
                {text}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="stat-grid">
          {STATS.map(({ icon: Icon, value, decimals, suffix, label }, index) => (
            <Reveal
              key={label}
              delay={index * 90}
              className="stat-reveal"
            >
              <div className="stat-card">
                <span className="stat-icon">
                  <Icon size={18} />
                </span>
                <span className="stat-num">
                  <Counter value={value} decimals={decimals} suffix={suffix} />
                </span>
                <span className="stat-label">{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
