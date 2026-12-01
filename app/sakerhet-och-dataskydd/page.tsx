import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/sakerhet-och-dataskydd");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function SakerhetOchDataskydd() {
  return (
    <PageShell path="/sakerhet-och-dataskydd">
      <Innehall />
    </PageShell>
  );
}
