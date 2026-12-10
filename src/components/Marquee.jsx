import { BRANDS } from "../data.js";
import { Zap } from "./Icons.jsx";

function Group() {
  return (
    <div className="marquee-group">
      {BRANDS.map((brand) => (
        <span className="brand-item" key={brand}>
          <Zap size={13} strokeWidth={2.4} />
          {brand}
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="brand-marquee" aria-hidden="true">
      <div className="marquee-track">
        <Group />
        <Group />
      </div>
    </div>
  );
}
