export default function ComparisonTable({ headers, rows, caption }: { headers: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-line bg-card text-sm">
        {caption && <caption className="py-2 text-left text-xs text-muted">{caption}</caption>}
        <thead>
          <tr className="bg-sand/70">
            {headers.map((h) => (
              <th key={h} scope="col" className="border border-line px-4 py-3 text-left font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? "bg-cream/60" : ""}>
              {row.map((cell, j) => (
                <td key={j} className="border border-line px-4 py-3 align-top">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
