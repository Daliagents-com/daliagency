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
  HowItWorks,
  LeadLeaks,
  MainOffer,
  OfferFaq,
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
    title: "Dali - AI-администратор, который отвечает на каждую заявку за 30 секунд",
    description:
      "Dali делает AI-агентов для сервисного бизнеса: AI-администратор для WhatsApp, Telegram и Instagram отвечает клиентам, уточняет запрос и записывает их 24/7. От $199/мес, настройка включена; оплата после двухнедельного пилота с письменным тестом. Тбилиси, Грузия.",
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
    title: "Dali - AI ადმინისტრატორი, რომელიც ყველა მოთხოვნას 30 წამში პასუხობს",
    description:
      "Dali ქმნის AI აგენტებს სერვისული ბიზნესისთვის: AI ადმინისტრატორი WhatsApp-ის, Telegram-ისა და Instagram-ისთვის პასუხობს კლიენტებს და ჩაწერს მათ 24/7. $199/თვე-დან, დაყენება შედის; გადახდა ორკვირიანი პილოტის წერილობითი ტესტის შემდეგ. თბილისი.",
    keywords: [
      "AI agent systems",
      "production AI agents",
      "workflow automation",
      "GEO SEO",
      "vibe code rescue",
    ],
  },
  arm: {
    title: "Dali - AI ադմինիստրատոր, որը պատասխանում է յուրաքանչյուր հայտին 30 վայրկյանում",
    description:
      "Dali-ն ստեղծում է AI գործակալներ ծառայությունների բիզնեսի համար. AI ադմինիստրատորը WhatsApp-ում, Telegram-ում և Instagram-ում պատասխանում է հաճախորդներին և գրանցում նրանց 24/7։ $199/ամիս-ից, կարգավորումը ներառված է։ Թբիլիսի։",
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
      <LeadLeaks locale={locale} />
      <HowItWorks locale={locale} />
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
