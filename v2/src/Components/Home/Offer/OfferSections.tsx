// Purpose: Home conversion path after the hero - which agents we build, how the
// pilot works, typical pilot scenarios, the one main offer, FAQ (with FAQPage data), closing CTA.
// Scope: Server components, no motion; copy in i18n/offer.ts.
import Link from "next/link";
import Container from "@/Components/Container/Container";
import { onestText, syneText } from "@/assets/fonts";
import { localizePath, type Locale } from "@/i18n/config";
import { offerCopy } from "@/i18n/offer";
import ContactButtons from "./ContactButtons";
import styles from "./Offer.module.css";

type SectionProps = { locale?: Locale };

function SectionHeader({
  id,
  label,
  heading,
}: {
  id: string;
  label: string;
  heading: string;
}) {
  return (
    <header className={styles.header}>
      <p className={`section-label ${styles.kicker}`}>{label}</p>
      <h2 id={id} className={`${syneText.className} ${styles.heading}`}>
        {heading}
      </h2>
    </header>
  );
}

export function AgentUseCases({ locale = "en" }: SectionProps) {
  const copy = offerCopy[locale].problem;
  return (
    <section id="what-we-build" className={styles.section} aria-labelledby="what-we-build-title">
      <Container wide>
        <div className={styles.inner}>
          <SectionHeader id="what-we-build-title" label={copy.label} heading={copy.heading} />
          <ul className={`${onestText.className} ${styles.grid}`}>
            {copy.items.map((item) => (
              <li key={item.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function HowItWorks({ locale = "en" }: SectionProps) {
  const copy = offerCopy[locale].how;
  return (
    <section id="how" className={styles.section} aria-labelledby="how-title">
      <Container wide>
        <div className={styles.inner}>
          <SectionHeader id="how-title" label={copy.label} heading={copy.heading} />
          <ol className={`${onestText.className} ${styles.grid}`}>
            {copy.steps.map((step, index) => (
              <li key={step.title} className={styles.card}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export function PilotScenarios({ locale = "en" }: SectionProps) {
  const copy = offerCopy[locale].cases;
  return (
    <section id="cases" className={styles.section} aria-labelledby="cases-title">
      <Container wide>
        <div className={styles.inner}>
          <SectionHeader id="cases-title" label={copy.label} heading={copy.heading} />
          <ul className={`${onestText.className} ${styles.cases}`}>
            {copy.items.map((item) => (
              <li key={item.title} className={styles.caseCard}>
                <p className={styles.caseIndustry}>{item.industry}</p>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <dl className={styles.caseFacts}>
                  <dt>{copy.beforeLabel}</dt>
                  <dd>{item.before}</dd>
                  <dt>{copy.agentLabel}</dt>
                  <dd>{item.agent}</dd>
                  <dt>{copy.testLabel}</dt>
                  <dd>
                    <ul className={styles.caseTests}>
                      {item.tests.map((test) => (
                        <li key={test}>{test}</li>
                      ))}
                    </ul>
                  </dd>
                </dl>
              </li>
            ))}
          </ul>
          <p className={`${onestText.className} ${styles.caseNote}`}>{copy.note}</p>
        </div>
      </Container>
    </section>
  );
}

export function MainOffer({ locale = "en" }: SectionProps) {
  const copy = offerCopy[locale].pricing;
  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      <Container wide>
        <div className={styles.inner}>
          <SectionHeader id="pricing-title" label={copy.label} heading={copy.heading} />
          <div className={`${onestText.className} ${styles.offer}`}>
            <div className={styles.offerMain}>
              <h3 className={styles.offerName}>{copy.name}</h3>
              <p className={styles.offerPrice}>
                {copy.price}
                <span className={styles.offerPriceNote}>{copy.priceNote}</span>
              </p>
              <ul className={styles.includes}>
                {copy.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className={styles.pilot}>{copy.pilot}</p>
              <ContactButtons locale={locale} source="pricing-offer" />
            </div>
            <aside className={styles.offerOther}>
              <h3 className={styles.cardTitle}>{copy.otherTitle}</h3>
              <p className={styles.cardBody}>{copy.otherBody}</p>
              <Link className={styles.textLink} href={localizePath("/solutions", locale)}>
                {copy.otherLink}
              </Link>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function OfferFaq({ locale = "en" }: SectionProps) {
  const copy = offerCopy[locale].faq;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.items.map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: { "@type": "Answer", text: item.body },
    })),
  };
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container wide>
        <div className={styles.inner}>
          <SectionHeader id="faq-title" label={copy.label} heading={copy.heading} />
          <div className={`${onestText.className} ${styles.faq}`}>
            {copy.items.map((item) => (
              <details key={item.title} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>{item.title}</summary>
                <p className={styles.cardBody}>{item.body}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FinalCta({ locale = "en" }: SectionProps) {
  const copy = offerCopy[locale].final;
  return (
    <section className={styles.final} aria-labelledby="final-cta-title">
      <Container wide>
        <div className={styles.inner}>
          <h2 id="final-cta-title" className={`${syneText.className} ${styles.finalHeading}`}>
            {copy.heading}
          </h2>
          <p className={`${onestText.className} ${styles.finalBody}`}>{copy.body}</p>
          <ContactButtons locale={locale} source="final-cta" tone="dark" />
        </div>
      </Container>
    </section>
  );
}
