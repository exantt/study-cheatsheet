import React from 'react';
import { Table2 } from 'lucide-react';
import type { ExampleTableRef, Locale, PropertyTableDef, UIStrings } from '../types/course';
import { sliceTableRows } from '../utils/tableSlice';

interface ExampleTablesPanelProps {
  tableRefs: ExampleTableRef[];
  tablesById: Record<string, PropertyTableDef>;
  locale: Locale;
  strings: UIStrings;
}

export const ExampleTablesPanel: React.FC<ExampleTablesPanelProps> = ({
  tableRefs,
  tablesById,
  locale,
  strings,
}) => {
  return (
    <div className="example-tables-panel" role="region" aria-label={strings.modalTablesHeading}>
      <div className="example-tables-panel__header">
        <div className="example-tables-panel__title">
          <Table2 size={15} aria-hidden="true" />
          <span>{strings.modalTablesHeading}</span>
        </div>
        <span className="example-tables-panel__hint">{strings.modalTablesHighlightNote}</span>
      </div>

      <div className="example-tables-list">
        {tableRefs.map((ref, idx) => {
          const table = tablesById[ref.tableId];
          if (!table) return null;
          const sliced = sliceTableRows(table, ref.highlightKeys, ref.contextRows ?? 2);
          const showLocalizedTitle =
            locale !== 'tr' &&
            table.title[locale].toLowerCase() !== table.bookTitle.toLowerCase();

          return (
            <div key={`${ref.tableId}-${idx}`} className="prop-table-card">
              <div className="prop-table-head">
                <div className="prop-table-head__titles">
                  <div className="prop-table-head__book">{table.bookTitle}</div>
                  {showLocalizedTitle && (
                    <div className="prop-table-head__sub">{table.title[locale]}</div>
                  )}
                </div>
                {(table.subHeader || ref.caption) && (
                  <div className="prop-table-head__pills">
                    {table.subHeader && (
                      <span className="prop-table-pill prop-table-pill--state">
                        {table.subHeader}
                      </span>
                    )}
                    {ref.caption && (
                      <span className="prop-table-pill prop-table-pill--ctx">{ref.caption}</span>
                    )}
                  </div>
                )}
              </div>

              <div className="prop-table-wrap">
                <table className="prop-table">
                  <thead>
                    <tr>
                      {table.columns.map((col, ci) => (
                        <th key={ci}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sliced.map((entry) => (
                      <React.Fragment key={entry.rowIndex}>
                        {entry.gapBefore && (
                          <tr className="prop-table__gap" aria-hidden="true">
                            <td className="prop-table__gap-marker">⋮</td>
                            {table.columns.length > 1 && (
                              <td colSpan={table.columns.length - 1} />
                            )}
                          </tr>
                        )}
                        <tr
                          className={
                            entry.highlighted ? 'prop-table__row--highlight' : undefined
                          }
                        >
                          {entry.row.map((cell, ci) => (
                            <td key={ci}>{cell}</td>
                          ))}
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              {table.footnote?.[locale] && (
                <p className="prop-table-footnote">{table.footnote[locale]}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
