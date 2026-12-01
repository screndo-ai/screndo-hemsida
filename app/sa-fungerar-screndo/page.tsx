import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/sa-fungerar-screndo");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function SaFungerarScrendo() {
  return (
    <PageShell path="/sa-fungerar-screndo">
      <Innehall />
    </PageShell>
  );
}
