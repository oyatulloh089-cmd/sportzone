import { TESTIMONIALS, onImgError } from "../data.js";
import { Quote, Star } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function Testimonials() {
  return (
    <section className="section testimonials" id="reviews">
      <div className="container">
        <Reveal className="section-head center">
          <span className="kicker">Sharhlar</span>
          <h2 className="h2">Sportchilar bizga ishonadi</h2>
          <p className="lead">
            2 400 dan ortiq mijoz o'z tajribasini baham ko'rdi. Mana ulardan
            ba'zilari.
          </p>
        </Reveal>

        <div className="t-grid">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.id} delay={index * 90}>
              <article className="t-card">
                <span className="t-quote-mark">
                  <Quote size={26} />
                </span>
                <div className="t-stars">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={13} />
                  ))}
                </div>
                <p className="t-quote">“{item.text}”</p>
                <div className="t-person">
                  <img
                    className="t-avatar"
                    src={item.avatar}
                    alt={item.name}
                    loading="lazy"
                    onError={onImgError}
                  />
                  <div>
                    <div className="t-name">{item.name}</div>
                    <div className="t-role">{item.role}</div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
