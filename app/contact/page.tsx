import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Contact Bellezza Beauty",
  description:
    "Contact Bellezza Beauty — questions, corrections, suggestions, and partnership inquiries. We read every message.",
  path: "/contact",
});

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">Contact Us</h1>
      <ContactForm />
    </div>
  );
}
