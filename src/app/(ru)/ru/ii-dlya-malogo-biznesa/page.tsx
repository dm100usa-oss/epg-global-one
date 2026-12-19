import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "../../../../styles/doc.css";
import "../../../../styles/article.css";

export const metadata: Metadata = {
  title: "ИИ для малого бизнеса в 2027 году: с чего начать - EPG Global ONE",
  description:
    "С чего начать внедрение ИИ в малом бизнесе: как выбрать первую задачу, проверить путь клиента, посчитать стоимость, измерить результат и обучить сотрудников. Практическое руководство EPG Global ONE.",
  authors: [{ name: "Dmitry Chumachkov", url: "https://www.linkedin.com/in/dmitry-c/" }],
  alternates: {
    canonical: "/ru/ii-dlya-malogo-biznesa",
    languages: { en: "/en/ai-for-small-business", es: "/es/ia-para-pequenas-empresas", ru: "/ru/ii-dlya-malogo-biznesa", "x-default": "/en/ai-for-small-business" },
  },
  openGraph: {
    title: "ИИ для малого бизнеса в 2027 году: с чего начать - EPG Global ONE",
    description: "С чего начать внедрение ИИ в малом бизнесе: как выбрать первую задачу, проверить путь клиента, посчитать стоимость, измерить результат и обучить сотрудников. Практическое руководство EPG Global ONE.",
    url: "/ru/ii-dlya-malogo-biznesa",
    siteName: "EPG Global ONE",
    locale: "ru_RU",
    type: "article",
    publishedTime: "2026-12-19",
    authors: ["Dmitry Chumachkov"],
  },
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/ru", "ii-dlya-malogo-biznesa.html"), "utf8");
const schema = fs.readFileSync(path.join(process.cwd(), "src/content/ru", "ii-dlya-malogo-biznesa-schema.json"), "utf8");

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
