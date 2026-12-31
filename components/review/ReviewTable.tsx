"use client";
import { Fragment, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

export type TableRow = { id: number; name?: string; cells: ReactNode[]; more?: ReactNode };
type Props = { caption: string; columns: string[]; rows: TableRow[]; lang: Locale };

/** A table that scrolls sideways on small screens. A row can open to show its card. */
export function ReviewTable({ caption, columns, rows, lang }: Props) {
  const t = getPortalText(lang).review;
  const [open, setOpen] = useState<number | null>(null);
  const opens = rows.some((r) => r.more);
  return (
    <div className="table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table className="attempts review-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => <th key={c} scope="col">{c}</th>)}
            {opens && <th className="no-print" scope="col">{t.action}</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, name, cells, more }) => (
            <Fragment key={id}>
              <tr>
                {cells.map((cell, i) => <td key={i}>{cell}</td>)}
                {more && (
                  <td className="no-print">
                    <button type="button" className="btn btn-plain" aria-expanded={open === id} aria-label={`${open === id ? t.close : t.open}: ${name}`} onClick={() => setOpen(open === id ? null : id)}>
                      {open === id ? t.close : t.open}
                    </button>
                  </td>
                )}
              </tr>
              {more && open === id && <tr className="table-more"><td colSpan={columns.length + 1}><div>{more}</div></td></tr>}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
