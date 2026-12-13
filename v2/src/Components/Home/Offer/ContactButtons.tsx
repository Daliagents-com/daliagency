// Purpose: Messenger-first contact row - WhatsApp primary, Telegram second,
// on-site demo booking as the quiet option. Every click is a funnel event.
// Why: 132 of 159 visitors who opened the 3-way consultation modal left at
// the choice step (PostHog, 2026-08..12); local buyers prefer messengers.
"use client";

import { AnalyticsEvent } from "@/lib/analytics/events";
import { trackClientEvent } from "@/lib/analytics/trackClient";
import { daliTelegramUrl, daliWhatsAppUrl } from "@/lib/contact";
import type { Locale } from "@/i18n/config";
import { offerCopy } from "@/i18n/offer";
import ConsultationTrigger from "@/Components/Consultation/ConsultationTrigger";
import styles from "./Offer.module.css";

type Props = {
  locale: Locale;
  source: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
};

export default function ContactButtons({
  locale,
  source,
  tone = "light",
  align = "start",
}: Props) {
  const copy = offerCopy[locale].cta;
  const whatsappHref = `${daliWhatsAppUrl}?text=${encodeURIComponent(copy.prefill)}`;
  const track = (action: string) =>
    trackClientEvent(AnalyticsEvent.CtaClick, { action, locale }, { source });

  return (
    <div className={styles.ctaBlock} data-tone={tone} data-align={align}>
      <div className={styles.ctaRow}>
        <a
          className={styles.ctaPrimary}
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("contact_whatsapp")}
        >
          {copy.whatsapp}
        </a>
        <a
          className={styles.ctaSecondary}
          href={daliTelegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("contact_telegram")}
        >
          {copy.telegram}
        </a>
      </div>
      <ConsultationTrigger source={source} className={styles.ctaLink}>
        {copy.demo}
      </ConsultationTrigger>
      <p className={styles.ctaNote}>{copy.note}</p>
    </div>
  );
}
