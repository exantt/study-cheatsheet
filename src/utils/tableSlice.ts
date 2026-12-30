import type { PropertyTableDef } from '../types/course';

export interface SlicedTableRow {
  row: string[];
  highlighted: boolean;
  gapBefore: boolean;
  rowIndex: number;
}

/**
 * Slices a property table around the target row keys, showing `contextRows`
 * neighboring rows above and below each target row. Overlapping or adjacent
 * ranges are merged automatically; distant ranges are flagged with `gapBefore`.
 */
export function sliceTableRows(
  table: PropertyTableDef,
  highlightKeys: string[],
  contextRows = 2,
): SlicedTableRow[] {
  const total = table.rows.length;
  if (total === 0) return [];

  const targetSet = new Set(highlightKeys);
  const ranges: Array<[number, number]> = [];

  for (let i = 0; i < total; i += 1) {
    if (targetSet.has(table.rows[i][0])) {
      const start = Math.max(0, i - contextRows);
      const end = Math.min(total - 1, i + contextRows);
      ranges.push([start, end]);
    }
  }

  if (ranges.length === 0) {
    return [];
  }

  ranges.sort((a, b) => a[0] - b[0]);

  const merged: Array<[number, number]> = [ranges[0]];
  for (let i = 1; i < ranges.length; i += 1) {
    const prev = merged[merged.length - 1];
    const curr = ranges[i];
    if (curr[0] <= prev[1] + 1) {
      prev[1] = Math.max(prev[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }

  const out: SlicedTableRow[] = [];
  for (let r = 0; r < merged.length; r += 1) {
    const [start, end] = merged[r];
    for (let idx = start; idx <= end; idx += 1) {
      out.push({
        row: table.rows[idx],
        highlighted: targetSet.has(table.rows[idx][0]),
        gapBefore: r > 0 && idx === start,
        rowIndex: idx,
      });
    }
  }

  return out;
}
