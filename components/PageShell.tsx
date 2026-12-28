import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, type PagePath } from "@/lib/seo";

// Ramen för undersidorna: meny, innehåll i fullbredd med startsidans
// klasser (home-*), sidfoten och brödsmulor i JSON-LD.
export default function PageShell({ path, children }: { path: PagePath; children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--page-bg)", minHeight: "100vh" }}>
      <JsonLd data={breadcrumbJsonLd(path)} />
      <Navbar />
      <main className="home">{children}</main>
      <SiteFooter />
    </div>
  );
}

// Inledningen på varje undersida, i samma stil som startsidans första vy:
// centrerad stor rubrik och, om de behövs, en kort underrubrik och en knapp.
export function PageHero({
  title,
  sub,
  action,
}: {
  title: string;
  sub?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <h1 className="page-hero-title">{title}</h1>
      {sub && <p className="page-hero-sub">{sub}</p>}
      {action}
    </section>
  );
}
