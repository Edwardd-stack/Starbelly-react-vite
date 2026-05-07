import { type JSX, useState } from "react";

const DISH_IMAGES = [
  "/img/header-img-1.webp",
  "/img/header-img-2.webp",
  "/img/header-img-3.webp",
];

export default function FloatingDishes(): JSX.Element {
  const [, setHovered] = useState<number | null>(null);

  return (
    <>
      <section className="fd-hero">
        {/* Ghost background icons */}
        {(["🍕", "🧁", "🍔", "🥗"] as const).map((icon, i) => (
          <span
            key={i}
            className="fd-ghost"
            style={{
              top: ["75%", "25%", "10%", "85%"][i],
              left: ["15%", "95%", "25%", "88%"][i],
            }}
          >
            {icon}
          </span>
        ))}

        <div className="fd-right">
          {/* Accent decorations */}
          <div className="fd-dot fd-dot-1" />
          <div className="fd-dot fd-dot-2" />
          <div className="fd-dot fd-dot-3" />
          <div className="fd-ring fd-ring-1" />

          {/* Bubbles */}
          <div className="fd-bubble fd-bubble-1">
            <span className="em">😋</span> Om-nom-nom...
          </div>
          <div className="fd-bubble fd-bubble-2">
            <span className="em">🥰</span> Sooooo delicious!
          </div>

          {/* Plate 1 — center-left, largest */}
          <div
            className="fd-plate fd-plate-1"
            onMouseEnter={() => setHovered(0)}
            onMouseLeave={() => setHovered(null)}
          >
            <img src={DISH_IMAGES[0]} alt="Dish 1" />
          </div>

          {/* Plate 2 — top-right */}
          <div
            className="fd-plate fd-plate-2"
            onMouseEnter={() => setHovered(1)}
            onMouseLeave={() => setHovered(null)}
          >
            <img src={DISH_IMAGES[1]} alt="Dish 2" />
          </div>

          {/* Plate 3 — bottom-right */}
          <div
            className="fd-plate fd-plate-3"
            onMouseEnter={() => setHovered(2)}
            onMouseLeave={() => setHovered(null)}
          >
            <img src={DISH_IMAGES[2]} alt="Dish 3" />
          </div>
        </div>
      </section>
    </>
  );
}
