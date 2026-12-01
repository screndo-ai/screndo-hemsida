import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "./Innehall";

export const metadata = pageMetadata("/pulsmatning-eller-medarbetarenkat");

// Texterna på svenska och engelska står i Innehall.tsx.
export default function PulsmatningEllerEnkat() {
  return (
    <PageShell path="/pulsmatning-eller-medarbetarenkat">
      <Innehall />
    </PageShell>
  );
}
