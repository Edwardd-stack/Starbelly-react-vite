import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";

// Ilova paneli ostidagi kichik ko'rsatkichlar (statik)
const APP_STATS = [
  { value: "4.9", label: "app.rating" },
  { value: "10K+", label: "app.downloads" },
  { value: "30 min", label: "app.delivery" },
];

export default function MobileApp() {
  const { t } = useTranslation();
  return (
    <section className="mobile-app-frame">
      <Container>
        <div className="app-panel">
          <div className="app-text">
            <p className="app-kicker">{t("home.appKicker")}</p>
            <h2 className="app-title">{t("home.appTitle")}</h2>
            <p className="app-desc">{t("home.appDesc")}</p>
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
                  <span>{t(stat.label)}</span>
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
