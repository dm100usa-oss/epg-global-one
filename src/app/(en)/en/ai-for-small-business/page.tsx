import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "../../../../styles/doc.css";
import "../../../../styles/article.css";

export const metadata: Metadata = {
  title: "AI for Small Businesses in 2027: Where to Start - EPG Global ONE",
  description:
    "How small businesses can start using AI: choose the first task, review the customer journey, estimate costs, measure results and train employees. A practical guide from EPG Global ONE.",
  authors: [{ name: "Dmitry Chumachkov", url: "https://www.linkedin.com/in/dmitry-c/" }],
  alternates: {
    canonical: "/en/ai-for-small-business",
    languages: { en: "/en/ai-for-small-business", es: "/es/ia-para-pequenas-empresas", ru: "/ru/ii-dlya-malogo-biznesa", "x-default": "/en/ai-for-small-business" },
  },
  openGraph: {
    title: "AI for Small Businesses in 2027: Where to Start - EPG Global ONE",
    description: "How small businesses can start using AI: choose the first task, review the customer journey, estimate costs, measure results and train employees. A practical guide from EPG Global ONE.",
    url: "/en/ai-for-small-business",
    siteName: "EPG Global ONE",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-19",
    authors: ["Dmitry Chumachkov"],
  },
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/en", "en-ai-for-small-business.html"), "utf8");
const schema = fs.readFileSync(path.join(process.cwd(), "src/content/en", "en-ai-for-small-business-schema.json"), "utf8");

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON.parse(schema)) }}
      />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
