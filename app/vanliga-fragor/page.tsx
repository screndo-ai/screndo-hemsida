import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import { FAQ, FAQ_MER } from "@/lib/faq";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/vanliga-fragor");

// Frågorna och svaren på båda språken står i lib/faq.ts.
export default function VanligaFragor() {
  return (
    <PageShell path="/vanliga-fragor">
      <JsonLd data={faqJsonLd([...FAQ, ...FAQ_MER])} />
      <Innehall />
    </PageShell>
  );
}
