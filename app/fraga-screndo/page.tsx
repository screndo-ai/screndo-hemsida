import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/fraga-screndo");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function FragaScrendo() {
  return (
    <PageShell path="/fraga-screndo">
      <Innehall />
    </PageShell>
  );
}
