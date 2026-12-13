import type { Metadata } from "next";
import nextDynamic from "next/dynamic";
import { notFound } from "next/navigation";
import Hero from "@/Components/Home/Hero";
import About from "@/Components/Home/About";
import {
  AcceptanceProtocol,
  Alternatives,
} from "@/Components/Home/Argument";
import {
  FinalCta,
  AgentUseCases,
  HowItWorks,
  MainOffer,
  OfferFaq,
  PilotScenarios,
} from "@/Components/Home/Offer/OfferSections";
import {
  isLocale,
  localizedLocales,
  type Locale,
} from "@/i18n/config";

// Prerender locale homes (generateStaticParams). No request-time data.
export const dynamic = "force-static";

// Projects stays SSR for a crawlable case grid.
const Projects = nextDynamic(() => import("@/Components/Home/Projects"), {
  ssr: true,
});

type LocalizedHomeProps = {
  params: Promise<{
    locale: string;
  }>;
};

const localizedMetadata: Record<
  Exclude<Locale, "en">,
  { title: string; description: string; keywords: string[] }
> = {
  ru: {
    title: "Dali - AI-агент под ваш бизнес за 14 дней, или вы не платите",
    description:
      "Dali строит AI-агентов под процессы бизнеса: заявки, продажи, поддержка, документы, голос - и запускает их на ваших данных за 14 дней. Фиксированная цена от $1,900; оплата только после письменного приёмочного теста. Тбилиси, Грузия.",
    keywords: [
      "AI агентские системы",
      "production AI агенты",
      "автоматизация workflow",
      "agent-first продукты",
      "GEO SEO AI агентство",
      "vibe code rescue",
      "human approval gates",
    ],
  },
  ge: {
    title: "Dali - AI აგენტი 14 დღეში, ან არ იხდით",
    description:
      "Dali ქმნის AI აგენტებს ბიზნეს-პროცესებისთვის: მოთხოვნები, გაყიდვები, მხარდაჭერა, დოკუმენტები - და უშვებს მათ 14 დღეში. ფიქსირებული ფასი $1,900-დან; გადახდა წერილობითი ტესტის შემდეგ. თბილისი.",
    keywords: [
      "AI agent systems",
      "production AI agents",
      "workflow automation",
      "GEO SEO",
      "vibe code rescue",
    ],
  },
  arm: {
    title: "Dali - AI գործակալ 14 օրում, կամ չեք վճարում",
    description:
      "Dali-ն կառուցում է AI գործակալներ բիզնես գործընթացների համար՝ հայտեր, վաճառք, աջակցություն, փաստաթղթեր, և գործարկում 14 օրում։ Ֆիքսված գին $1,900-ից, վճարում գրավոր թեստից հետո։ Թբիլիսի։",
    keywords: [
      "AI agent systems",
      "production AI agents",
      "workflow automation",
      "GEO SEO",
      "vibe code rescue",
    ],
  },
};

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalizedHomeProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale) || locale === "en") {
    return {};
  }

  const metadata = localizedMetadata[locale];

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/",
        ru: "/ru",
        ka: "/ge",
        hy: "/arm",
        "x-default": "/",
      },
    },
  };
}

export default async function LocalizedHome({ params }: LocalizedHomeProps) {
  const { locale } = await params;

  if (!isLocale(locale) || locale === "en") {
    notFound();
  }

  return (
    <main>
      <Hero locale={locale} />
      <AgentUseCases locale={locale} />
      <HowItWorks locale={locale} />
      <PilotScenarios locale={locale} />
      <AcceptanceProtocol locale={locale} />
      <MainOffer locale={locale} />
      <Alternatives locale={locale} />
      <OfferFaq locale={locale} />
      <Projects locale={locale} />
      <About locale={locale} />
      <FinalCta locale={locale} />
    </main>
  );
}
