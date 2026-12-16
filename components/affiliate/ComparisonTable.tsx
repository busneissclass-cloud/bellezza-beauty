export default function ComparisonTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: string[][];
  caption?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full border-collapse bg-card text-sm">
        {caption && <caption className="px-4 py-3 text-left text-xs text-muted">{caption}</caption>}
        <thead>
          <tr className="bg-sand/70">
            {headers.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 text-left font-display text-base font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? "bg-cream/60" : ""}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="border-t border-line px-4 py-3 text-left align-top font-semibold">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="border-t border-line px-4 py-3 align-top text-muted">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
