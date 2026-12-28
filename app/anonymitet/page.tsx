import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/anonymitet");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function Anonymitet() {
  return (
    <PageShell path="/anonymitet">
      <Innehall />
    </PageShell>
  );
}
