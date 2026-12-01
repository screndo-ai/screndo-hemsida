import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/om-screndo");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function OmScrendo() {
  return (
    <PageShell path="/om-screndo">
      <Innehall />
    </PageShell>
  );
}
