import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { LuCreditCard, LuDatabase, LuInfo, LuMail, LuPhone, LuShieldCheck, LuUserCog } from "react-icons/lu";
import {
  PRIVACY_OFFICER,
  PRIVACY_UPDATED,
  privacySections,
  privacySummary,
} from "../../../lib/data/privacy";
import "../../../css/privacy.css";

const SUMMARY_ICONS = [LuDatabase, LuCreditCard, LuUserCog];

export default function PrivacyPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === "ko" ? "ko" : "en";
  const sections = privacySections[lang];

  return (
    <section className="privacy-page">
      <Container>
        {/* Qisqacha: 3 ta asosiy va'da */}
        <div className="privacy-summary">
          {privacySummary[lang].map((item, i) => {
            const Icon = SUMMARY_ICONS[i];
            return (
              <div className="privacy-summary-card" key={item.title}>
                <span className="privacy-summary-icon">
                  <Icon />
                </span>
                <b>{item.title}</b>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="privacy-layout">
          {/* Mundarija */}
          <aside className="privacy-toc">
            <span className="privacy-toc-title">{t("privacy.contents")}</span>
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
            <a href="#officer">{t("privacy.officerTitle")}</a>
          </aside>

          <div className="privacy-body">
            <p className="privacy-updated">
              <LuShieldCheck /> {t("privacy.updated", { date: PRIVACY_UPDATED })}
            </p>
            <p className="privacy-lead">{t("privacy.lead")}</p>

            {sections.map((s) => (
              <article className="privacy-section" id={s.id} key={s.id}>
                <h3>{s.title}</h3>
                {s.intro && <p>{s.intro}</p>}
                {s.items && (
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className="privacy-table-wrap">
                    <table className="privacy-table">
                      <thead>
                        <tr>
                          {s.table.head.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) => (
                              <td key={i}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            ))}

            {/* Mas'ul shaxs */}
            <article className="privacy-section privacy-officer" id="officer">
              <h3>{t("privacy.officerTitle")}</h3>
              <p>{t("privacy.officerText")}</p>
              <div className="privacy-officer-card">
                <b>{PRIVACY_OFFICER.name}</b>
                <span>{t("privacy.officerRole")}</span>
                <a href={`mailto:${PRIVACY_OFFICER.email}`}>
                  <LuMail /> {PRIVACY_OFFICER.email}
                </a>
                <a href={`tel:${PRIVACY_OFFICER.phone.replace(/\s/g, "")}`}>
                  <LuPhone /> {PRIVACY_OFFICER.phone}
                </a>
              </div>
              <p className="privacy-demo">
                <LuInfo /> {t("privacy.demo")}
              </p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
