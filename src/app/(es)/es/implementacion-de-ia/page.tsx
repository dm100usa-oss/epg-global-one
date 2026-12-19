import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "../../../../styles/doc.css";

export const metadata: Metadata = {
  title: "Implementación de IA y asistentes digitales - EPG Global ONE",
  description:
    "EPG Global ONE ayuda a las pequeñas empresas a usar la IA en ventas, atención al cliente y trabajo diario: asistentes digitales, capacitación del personal y talleres prácticos. Sur de Florida y en línea.",
  alternates: {
    canonical: "/es/implementacion-de-ia",
    languages: { en: "/en/ai-implementation", es: "/es/implementacion-de-ia", ru: "/ru/vnedrenie-ii", "x-default": "/en/ai-implementation" },
  },
  openGraph: {
    title: "Implementación de IA y asistentes digitales - EPG Global ONE",
    description: "EPG Global ONE ayuda a las pequeñas empresas a usar la IA en ventas, atención al cliente y trabajo diario: asistentes digitales, capacitación del personal y talleres prácticos. Sur de Florida y en línea.",
    url: "/es/implementacion-de-ia",
    siteName: "EPG Global ONE",
    locale: "es_ES",
    type: "website",
  },
};

const html = fs.readFileSync(path.join(process.cwd(), "src/content/es", "es-implementacion-de-ia.html"), "utf8");
const schema = fs.readFileSync(path.join(process.cwd(), "src/content/es", "es-implementacion-de-ia-schema.json"), "utf8");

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
