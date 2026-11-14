import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { LuChevronDown, LuFileText, LuMessageCircleQuestion } from "react-icons/lu";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import "../../../css/help.css";

const TABS = [
  { value: "faq", label: "help.faq", icon: LuMessageCircleQuestion },
  { value: "terms", label: "help.terms", icon: LuFileText },
] as const;
type Tab = (typeof TABS)[number]["value"];

export default function HelpPage() {
  const [tab, setTab] = useState<Tab>("faq");
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === "ko" ? "ko" : "en";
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
              <Icon /> {t(label)}
            </button>
          ))}
        </div>

        {tab === "faq" && (
          <div className="faq-list">
            {faq[lang].map((item, index) => {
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
            {terms[lang].map((term, index) => (
              <li key={term}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{term}</p>
              </li>
            ))}
          </ol>
        )}

      </Container>
    </section>
  );
}
