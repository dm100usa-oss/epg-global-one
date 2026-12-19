import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "../../../../styles/doc.css";

export const metadata: Metadata = {
  title: "Внедрение ИИ и цифровых помощников - EPG Global ONE",
  description:
    "EPG Global ONE помогает малому бизнесу применять ИИ в продажах, обслуживании клиентов и ежедневной работе: цифровые помощники, обучение сотрудников, практические семинары. Южная Флорида и онлайн.",
  alternates: {
    canonical: "/ru/vnedrenie-ii",
    languages: { en: "/en/ai-implementation", es: "/es/implementacion-de-ia", ru: "/ru/vnedrenie-ii", "x-default": "/en/ai-implementation" },
  },
  openGraph: {
    title: "Внедрение ИИ и цифровых помощников - EPG Global ONE",
    description: "EPG Global ONE помогает малому бизнесу применять ИИ в продажах, обслуживании клиентов и ежедневной работе: цифровые помощники, обучение сотрудников, практические семинары. Южная Флорида и онлайн.",
    url: "/ru/vnedrenie-ii",
    siteName: "EPG Global ONE",
    locale: "ru_RU",
    type: "website",
  },
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/ru", "vnedrenie-ii.html"), "utf8");
const schema = fs.readFileSync(path.join(process.cwd(), "src/content/ru", "vnedrenie-ii-schema.json"), "utf8");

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
