import {
  Instagram,
  Mail,
  MapPin,
  Phone,
  Telegram,
  Youtube,
  Zap,
} from "./Icons.jsx";

const columns = [
  {
    title: "Do'kon",
    links: [
      { label: "Yangi kolleksiya", href: "#drop" },
      { label: "Futbol", href: "#shop" },
      { label: "Basketbol", href: "#shop" },
      { label: "Fitnes", href: "#shop" },
      { label: "Yugurish", href: "#shop" },
    ],
  },
  {
    title: "Yordam",
    links: [
      { label: "Yetkazib berish", href: "#contact" },
      { label: "Qaytarish shartlari", href: "#contact" },
      { label: "To'lov usullari", href: "#contact" },
      { label: "Ko'p so'raladigan savollar", href: "#contact" },
      { label: "Aloqa", href: "#contact" },
    ],
  },
  {
    title: "Kompaniya",
    links: [
      { label: "Biz haqimizda", href: "#about" },
      { label: "Sharhlar", href: "#reviews" },
      { label: "Karyera", href: "#contact" },
      { label: "Hamkorlik", href: "#contact" },
    ],
  },
];

const payments = ["Visa", "Mastercard", "Payme", "Click", "Uzum"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-mark">
                <Zap size={17} strokeWidth={2.2} />
              </span>
              <span className="brand-name">
                SPORT<span className="brand-accent">ZONE</span>
              </span>
            </a>
            <p className="footer-desc">
              O'zbekistondagi zamonaviy sport do'koni. Sifatli jihozlar, tez
              yetkazib berish va sog'lom turmush tarzi.
            </p>
            <div className="socials">
              <a href="#contact" className="social-btn" aria-label="Telegram">
                <Telegram size={16} />
              </a>
              <a href="#contact" className="social-btn" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#contact" className="social-btn" aria-label="YouTube">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a className="footer-link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col">
            <h4>Bog'lanish</h4>
            <ul className="footer-contact">
              <li>
                <Phone size={15} />
                <a href="tel:+998712001234" className="footer-link">
                  +998 71 200 12 34
                </a>
              </li>
              <li>
                <Mail size={15} />
                <a href="mailto:hello@sportzone.uz" className="footer-link">
                  hello@sportzone.uz
                </a>
              </li>
              <li>
                <MapPin size={15} />
                <span>Toshkent, Amir Temur ko'chasi 108</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SPORTZONE. Barcha huquqlar himoyalangan.</span>
          <div className="payments">
            {payments.map((pay) => (
              <span className="pay" key={pay}>
                {pay}
              </span>
            ))}
          </div>
          <span>O'zbekistonda ishlab chiqilgan</span>
        </div>
      </div>
    </footer>
  );
}
