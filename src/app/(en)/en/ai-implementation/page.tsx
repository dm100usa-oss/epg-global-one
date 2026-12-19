import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "../../../../styles/doc.css";

export const metadata: Metadata = {
  title: "AI Implementation & Digital Assistants - EPG Global ONE",
  description:
    "EPG Global ONE helps small businesses use AI in sales, customer service and everyday work: digital assistants, staff training and hands-on workshops. South Florida and online.",
  alternates: {
    canonical: "/en/ai-implementation",
    languages: { en: "/en/ai-implementation", es: "/es/implementacion-de-ia", ru: "/ru/vnedrenie-ii", "x-default": "/en/ai-implementation" },
  },
  openGraph: {
    title: "AI Implementation & Digital Assistants - EPG Global ONE",
    description: "EPG Global ONE helps small businesses use AI in sales, customer service and everyday work: digital assistants, staff training and hands-on workshops. South Florida and online.",
    url: "/en/ai-implementation",
    siteName: "EPG Global ONE",
    locale: "en_US",
    type: "website",
  },
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/en", "en-ai-implementation.html"), "utf8");
const schema = fs.readFileSync(path.join(process.cwd(), "src/content/en", "en-ai-implementation-schema.json"), "utf8");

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
