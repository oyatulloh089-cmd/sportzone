import { useState } from "react";
import { Check, Sparkles, Zap } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function Newsletter() {
  const [done, setDone] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <section className="section cta" id="contact">
      <div className="container">
        <Reveal>
          <div className="cta-panel">
            <div className="cta-copy">
              <span className="kicker">Yangiliklar</span>
              <h2 className="cta-title">
                Yangi drop'ni birinchi
                <br />
                bo'lib ko'ring.
              </h2>
              <p>
                Yangi kolleksiyalar, maxsus chegirmalar va sport bo'yicha
                maslahatlar — to'g'ridan-to'g'ri pochtangizda.
              </p>

              <div className="cta-callout">
                <span className="callout-icon">
                  <Zap size={16} />
                </span>
                <div>
                  <strong>Birinchi xaridga 10% chegirma</strong>
                  <span>Obuna bo'lganingizdan so'ng darhol yuboramiz.</span>
                </div>
              </div>
            </div>

            <div className="cta-box">
              <h3>
                <Sparkles size={17} /> SPORTZONE Club
              </h3>

              {done ? (
                <div className="nl-success">
                  <Check size={20} />
                  <div>
                    <strong>Rahmat!</strong>
                    <span>Siz muvaffaqiyatli obuna bo'ldingiz.</span>
                  </div>
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleSubmit}>
                  <input
                    className="nl-input"
                    type="email"
                    placeholder="Email manzilingiz"
                    aria-label="Email manzilingiz"
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Obuna bo'lish
                  </button>
                </form>
              )}

              <ul className="cta-perks">
                <li>
                  <Check size={13} /> Haftalik yangi drop'lar
                </li>
                <li>
                  <Check size={13} /> Faqat obunachilar uchun chegirmalar
                </li>
                <li>
                  <Check size={13} /> Spam yo'q — istalgan vaqtda bekor qilish
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
