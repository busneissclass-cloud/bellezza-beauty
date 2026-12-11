import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy Policy | Bellezza Beauty",
  description: "What Bellezza Beauty collects, why, and how you can control it. Last updated 11 December 2026.",
  path: "/privacy-policy",
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <h1 className="mt-6 font-display text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 11 December 2026.</p>
      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <h2 className="font-display text-2xl pt-4">Information We Collect</h2>
        <p>Bellezza Beauty collects very little information. We do not require accounts, and we do not sell personal information. If you use the contact form or newsletter form, the information you type is validated in your browser; it is not currently sent to or stored by any backend, because neither form is connected to a service yet. Once a provider is connected, this policy will be updated to name it.</p>
        <h2 className="font-display text-2xl pt-4">Analytics</h2>
        <p>Google Analytics 4 is not currently installed on this site. If it is added later, this policy will be updated to describe what it collects and how to opt out.</p>
        <h2 className="font-display text-2xl pt-4">Cookies</h2>
        <p>This site uses only essential, functional cookies needed for the site to work, unless and until analytics or advertising cookies are added. See our Cookie Policy for details.</p>
        <h2 className="font-display text-2xl pt-4">Third-Party Links</h2>
        <p>Our articles link to external websites, including authoritative sources and social profiles. We are not responsible for the privacy practices of external sites.</p>
        <h2 className="font-display text-2xl pt-4">Children</h2>
        <p>Bellezza Beauty is intended for readers aged 18 and over. We do not knowingly collect information from children.</p>
        <h2 className="font-display text-2xl pt-4">Your Rights</h2>
        <p>If you are in a jurisdiction that gives you rights over your personal information, you may contact us through the Contact page to ask what information we hold about you and to request its deletion. Contact email: [contact email — to be provided by owner].</p>
        <h2 className="font-display text-2xl pt-4">Contact</h2>
        <p>Business address: [business address — to be provided by owner]. This policy will be updated with real contact details when the owner provides them.</p>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Questions about this page? Visit our <Link href="/contact" className="font-semibold underline">Contact page</Link>.
      </p>
    </div>
  );
}
