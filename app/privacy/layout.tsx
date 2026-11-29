import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Sidans metadata i HTML:en från början (sidan själv är en klientkomponent
// och kan inte exportera metadata). På engelska byts titeln i webbläsaren
// via LanguageContext (lib/seo.ts).
export const metadata = pageMetadata("/privacy");

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/privacy")} />
      {children}
    </>
  );
}
