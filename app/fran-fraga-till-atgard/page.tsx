import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/fran-fraga-till-atgard");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function FranFragaTillAtgard() {
  return (
    <PageShell path="/fran-fraga-till-atgard">
      <Innehall />
    </PageShell>
  );
}
