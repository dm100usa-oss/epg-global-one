import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "../../../../styles/doc.css";
import "../../../../styles/article.css";

export const metadata: Metadata = {
  title: "IA para pequeñas empresas en 2027: por dónde empezar - EPG Global ONE",
  description:
    "Cómo empezar a usar la IA en una pequeña empresa: elegir la primera tarea, revisar el recorrido del cliente, calcular costos, medir resultados y capacitar al personal. Guía práctica de EPG Global ONE.",
  authors: [{ name: "Dmitry Chumachkov", url: "https://www.linkedin.com/in/dmitry-c/" }],
  alternates: {
    canonical: "/es/ia-para-pequenas-empresas",
    languages: { en: "/en/ai-for-small-business", es: "/es/ia-para-pequenas-empresas", ru: "/ru/ii-dlya-malogo-biznesa", "x-default": "/en/ai-for-small-business" },
  },
  openGraph: {
    title: "IA para pequeñas empresas en 2027: por dónde empezar - EPG Global ONE",
    description: "Cómo empezar a usar la IA en una pequeña empresa: elegir la primera tarea, revisar el recorrido del cliente, calcular costos, medir resultados y capacitar al personal. Guía práctica de EPG Global ONE.",
    url: "/es/ia-para-pequenas-empresas",
    siteName: "EPG Global ONE",
    locale: "es_ES",
    type: "article",
    publishedTime: "2026-12-19",
    authors: ["Dmitry Chumachkov"],
  },
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/es", "es-ia-para-pequenas-empresas.html"), "utf8");
const schema = fs.readFileSync(path.join(process.cwd(), "src/content/es", "es-ia-para-pequenas-empresas-schema.json"), "utf8");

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
