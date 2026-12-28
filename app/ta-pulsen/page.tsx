import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/ta-pulsen");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function TaPulsen() {
  return (
    <PageShell path="/ta-pulsen">
      <Innehall />
    </PageShell>
  );
}
