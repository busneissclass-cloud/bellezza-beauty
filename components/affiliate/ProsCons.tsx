export default function ProsCons({ pros, cons, title = "Pros and Cons" }: { pros: string[]; cons: string[]; title?: string }) {
  return (
    <div className="border border-line bg-card p-5">
      <h3 className="font-display text-xl">{title}</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-sage">Pros</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">{pros.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Cons</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">{cons.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
