import type { Metadata } from "next";
import nextDynamic from "next/dynamic";
import Hero from "../../Components/Home/Hero";
import About from "../../Components/Home/About";
import {
  AcceptanceProtocol,
  Alternatives,
} from "../../Components/Home/Argument";
import {
  FinalCta,
  AgentUseCases,
  HowItWorks,
  MainOffer,
  OfferFaq,
} from "@/Components/Home/Offer/OfferSections";
import { absoluteUrl } from "@/lib/seo/site";

// Prerender + CDN-friendly HTML (no headers()/cookies in this tree).
export const dynamic = "force-static";

// Projects stays SSR for a crawlable case grid.
const Projects = nextDynamic(() => import("../../Components/Home/Projects"), {
  ssr: true,
});

const homeKeywords = [
  "AI agent systems",
  "production AI agents",
  "workflow automation",
  "agent-first products",
  "AI agent agency",
  "lead response agent",
  "client inbox agent",
  "knowledge assistant",
  "human approval gates",
  "vibe code rescue",
  "GEO SEO for AI agencies",
  "AI visibility systems",
];

const title = "Dali - custom AI agents for business, paid after they work";
const description =
  "Dali builds custom AI agents that take over whole business processes - lead response, sales, support, documents, voice - inside your tools. Fixed price from $1,900 per workflow; the invoice waits for a written acceptance test. Tbilisi, Georgia.";

export const metadata: Metadata = {
  title,
  description,
  keywords: homeKeywords,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      ru: "/ru",
      ka: "/ge",
      hy: "/arm",
      "x-default": "/",
    },
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl("/"),
    siteName: "Dali",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Home() {
  return (
    <main>
      <Hero locale="en" />
      <AgentUseCases locale="en" />
      <HowItWorks locale="en" />
      <AcceptanceProtocol locale="en" />
      <MainOffer locale="en" />
      <Alternatives locale="en" />
      <OfferFaq locale="en" />
      <Projects locale="en" />
      <About locale="en" />
      <FinalCta locale="en" />
    </main>
  );
}
