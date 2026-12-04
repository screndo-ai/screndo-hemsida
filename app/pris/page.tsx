import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/pris");

// Prissidan. Den engelska versionen har en egen adress, /en/pricing, med
// samma innehåll (Innehall.tsx). Inget belopp på sidan.
export default function Pris() {
  return (
    <PageShell path="/pris">
      <Innehall />
    </PageShell>
  );
}
