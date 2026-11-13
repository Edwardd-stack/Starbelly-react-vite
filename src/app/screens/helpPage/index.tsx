import { useState } from "react";
import { Container } from "@mui/material";
import { LuChevronDown, LuFileText, LuMail, LuMapPin, LuMessageCircleQuestion, LuPhone } from "react-icons/lu";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import { RESTAURANT } from "../../../lib/data/restaurant";
import "../../../css/help.css";

const TABS = [
  { value: "faq", label: "FAQ", icon: LuMessageCircleQuestion },
  { value: "terms", label: "Terms", icon: LuFileText },
  { value: "contact", label: "Contact", icon: LuMapPin },
] as const;
type Tab = (typeof TABS)[number]["value"];

export default function HelpPage() {
  const [tab, setTab] = useState<Tab>("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="help-page">
      <Container className="help-inner">
        <div className="help-tabs" role="tablist">
          {TABS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              role="tab"
              aria-selected={tab === value}
              className={tab === value ? "active" : ""}
              onClick={() => setTab(value)}
            >
              <Icon /> {label}
            </button>
          ))}
        </div>

        {tab === "faq" && (
          <div className="faq-list">
            {faq.map((item, index) => {
              const open = openIndex === index;
              return (
                <div className={open ? "faq-item open" : "faq-item"} key={item.question}>
                  <button onClick={() => setOpenIndex(open ? null : index)} aria-expanded={open}>
                    <span>{item.question}</span>
                    <LuChevronDown />
                  </button>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "terms" && (
          <ol className="terms-list">
            {terms.map((term, index) => (
              <li key={term}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{term}</p>
              </li>
            ))}
          </ol>
        )}

        {tab === "contact" && (
          <div className="contact-grid">
            <div className="contact-card">
              <h4>Visit us</h4>
              <p>
                <LuMapPin /> {RESTAURANT.address}
              </p>
              <p>
                <LuPhone /> <a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}>{RESTAURANT.phone}</a>
              </p>
              <p>
                <LuMail /> <a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a>
              </p>
              <div className="contact-hours">
                <span>Mon–Fri</span>
                <b>10:00 – 22:00</b>
                <span>Sat–Sun</span>
                <b>11:00 – 23:00</b>
              </div>
            </div>
            <div className="contact-map" id="contact-map">
              <a
                className="map-fallback"
                href={`https://map.kakao.com/link/map/${RESTAURANT.name},${RESTAURANT.lat},${RESTAURANT.lng}`}
                target="_blank"
                rel="noreferrer"
              >
                <LuMapPin /> Open in Kakao Map
              </a>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
