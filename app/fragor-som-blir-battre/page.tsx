import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/fragor-som-blir-battre");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function FragorSomBlirBattre() {
  return (
    <PageShell path="/fragor-som-blir-battre">
      <Innehall />
    </PageShell>
  );
}
