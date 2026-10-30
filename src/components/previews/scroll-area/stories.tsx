'use client';

import { ScrollArea } from '@/components/ScrollArea';

const items = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`);
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const regions = [
  'North America', 'South America', 'Western Europe', 'Eastern Europe', 'Middle East', 'Africa',
  'South Asia', 'East Asia', 'Southeast Asia', 'Oceania', 'Central America', 'Caribbean',
];

export function Default() {
  return (
    <ScrollArea className="h-64 w-64 rounded-5 border bg-surface-base">
      <div className="space-y-1 p-3">
        {items.map((item) => (
          <div key={item} className="rounded-4 px-2 py-1.5 text-base text-ink-gray-8 hover:bg-surface-gray-2">
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export function WideTable() {
  const rows = regions.map((region, r) => ({
    region,
    values: months.map((_, m) => ((r * 7 + m * 13) % 90) + 10),
  }));
  return (
    <ScrollArea orientation="both" className="h-72 w-full max-w-lg rounded-5 border bg-surface-base">
      <table className="text-base text-ink-gray-8">
        <thead>
          <tr className="border-b text-ink-gray-5">
            <th className="whitespace-nowrap px-3 py-2 text-left font-medium">Region</th>
            {months.map((month) => (
              <th key={month} className="px-3 py-2 text-right font-medium">{month}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.region} className="border-b">
              <td className="whitespace-nowrap px-3 py-2">{row.region}</td>
              {row.values.map((value, i) => (
                <td key={i} className="px-3 py-2 text-right tabular-nums">{value}k</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  );
}
