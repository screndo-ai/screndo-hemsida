import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/roller-och-behorighet");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function RollerOchBehorighet() {
  return (
    <PageShell path="/roller-och-behorighet">
      <Innehall />
    </PageShell>
  );
}
