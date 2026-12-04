import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";
import Innehall from "@/app/pris/Innehall";

export const metadata = pageMetadata("/en/pricing");

// Engelska prissidan. Adressen bestämmer språket (EN_ROUTES i
// lib/LanguageContext.tsx), så servern skriver sidan på engelska.
export default function Pricing() {
  return (
    <PageShell path="/en/pricing">
      <Innehall />
    </PageShell>
  );
}
