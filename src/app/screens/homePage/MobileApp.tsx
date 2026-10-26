import { Container } from "@mui/material";

// Ilova paneli ostidagi kichik ko'rsatkichlar (statik)
const APP_STATS = [
  { value: "4.9", label: "App rating" },
  { value: "10K+", label: "Downloads" },
  { value: "30 min", label: "Avg. delivery" },
];

export default function MobileApp() {
  return (
    <section className="mobile-app-frame">
      <Container>
        <div className="app-panel">
          <div className="app-text">
            <p className="app-kicker">Starbelly app</p>
            <h2 className="app-title">Order faster with our mobile app.</h2>
            <p className="app-desc">
              Browse the menu, track your order in real time and get exclusive
              app-only discounts.
            </p>
            <div className="app-buttons">
              <a href="https://play.google.com/" target="_blank" rel="noreferrer">
                <img src="/img/googleplay-btn.svg" alt="Get it on Google Play" />
              </a>
              <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                <img src="/img/appstore-btn.svg" alt="Download on the App Store" />
              </a>
            </div>
            <div className="app-stats">
              {APP_STATS.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="app-visual">
            <span className="app-circle big" />
            <span className="app-circle small" />
            <img className="app-phones" src="/img/phones.png" alt="Starbelly mobile app" />
          </div>
        </div>
      </Container>
    </section>
  );
}
