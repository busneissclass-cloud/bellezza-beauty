import { Check, X } from "lucide-react";

export default function ProsCons({
  pros,
  cons,
  title = "Pros and Cons",
}: {
  pros: string[];
  cons: string[];
  title?: string;
}) {
  return (
    <div className="card-lift rounded-2xl border border-line bg-card p-6">
      <h3 className="font-display text-xl">{title}</h3>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sage">What we like</p>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
            {pros.map((p) => (
              <li key={p} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-dark">Things to know</p>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
            {cons.map((c) => (
              <li key={c} className="flex gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
