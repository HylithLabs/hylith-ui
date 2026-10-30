// API reference tables, ported from frappe-ui's Docs PropsTable / SlotsTable
// (MIT). Fed by the same propsData / slotsData shape.
import type { ReactNode } from 'react';

export type PropRow = {
  name: string;
  description: string;
  required?: boolean;
  type: string;
  default?: string;
};

export type SlotRow = { name: string; description: string; type: string };

function Cell({ children }: { children: ReactNode }) {
  return <td className="border-t border-outline-gray-1 px-3 py-2.5 align-top">{children}</td>;
}

function Mono({ children }: { children: ReactNode }) {
  return <code className="font-mono text-xs text-ink-gray-8">{children}</code>;
}

export function PropsTable({ data }: { data: PropRow[] }) {
  return (
    <div className="not-prose my-4 overflow-x-auto rounded-6 border border-outline-gray-1">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="text-xs font-medium text-ink-gray-5">
            <th className="px-3 py-2">Prop</th>
            <th className="px-3 py-2">Default</th>
            <th className="px-3 py-2">Type &amp; description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.name}>
              <Cell>
                <Mono>{row.name}</Mono>
                {row.required && <span className="ml-1 text-xs text-ink-red-6">*</span>}
              </Cell>
              <Cell>{row.default ? <Mono>{row.default}</Mono> : <span className="text-ink-gray-4">—</span>}</Cell>
              <Cell>
                <div className="grid gap-0.5">
                  <Mono>{row.type}</Mono>
                  <span className="text-ink-gray-6">{row.description}</span>
                </div>
              </Cell>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type ExposedRow = { name: string; description: string; type: string };

export function ExposedTable({ data }: { data: ExposedRow[] }) {
  return (
    <div className="not-prose my-4 overflow-x-auto rounded-6 border border-outline-gray-1">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="text-xs font-medium text-ink-gray-5">
            <th className="px-3 py-2">Exposed</th>
            <th className="px-3 py-2">Type &amp; description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.name}>
              <Cell>
                <Mono>{row.name}</Mono>
              </Cell>
              <Cell>
                <div className="grid gap-0.5">
                  <Mono>{row.type}</Mono>
                  <span className="text-ink-gray-6">{row.description}</span>
                </div>
              </Cell>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SlotsTable({ data }: { data: SlotRow[] }) {
  return (
    <div className="not-prose my-4 overflow-x-auto rounded-6 border border-outline-gray-1">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="text-xs font-medium text-ink-gray-5">
            <th className="px-3 py-2">Slot</th>
            <th className="px-3 py-2">Type &amp; description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.name}>
              <Cell>
                <Mono>{row.name}</Mono>
              </Cell>
              <Cell>
                <div className="grid gap-0.5">
                  <Mono>{row.type}</Mono>
                  <span className="text-ink-gray-6">{row.description}</span>
                </div>
              </Cell>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
