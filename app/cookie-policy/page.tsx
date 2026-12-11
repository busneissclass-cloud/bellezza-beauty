import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Cookie Policy | Bellezza Beauty",
  description: "What cookies Bellezza Beauty uses, why, and how to control them. Last updated 11 December 2026.",
  path: "/cookie-policy",
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
      <h1 className="mt-6 font-display text-4xl">Cookie Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 11 December 2026.</p>
      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <h2 className="font-display text-2xl pt-4">What Are Cookies?</h2>
        <p>Cookies are small files stored on your device that help a website work. Some cookies are essential; others are used for analytics or advertising.</p>
        <h2 className="font-display text-2xl pt-4">Cookies We Use</h2>
        <p>At present, Bellezza Beauty uses only essential cookies needed for the website to function. No analytics cookies, advertising cookies, or third-party tracking cookies are currently installed.</p>
        <h2 className="font-display text-2xl pt-4">Cookies We May Add Later</h2>
        <p>If Google Analytics 4 or an advertising network is added in future, this policy will be updated to name the cookies, what they collect, and how long they last — before they are installed.</p>
        <h2 className="font-display text-2xl pt-4">Managing Cookies</h2>
        <p>You can block or delete cookies in your browser settings. Blocking essential cookies may affect how the site works. Your browser documentation explains how to manage cookies for your specific browser.</p>
        <h2 className="font-display text-2xl pt-4">Contact</h2>
        <p>Questions about this policy can be sent through the Contact page. Business address: [business address — to be provided by owner].</p>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Questions about this page? Visit our <Link href="/contact" className="font-semibold underline">Contact page</Link>.
      </p>
    </div>
  );
}
