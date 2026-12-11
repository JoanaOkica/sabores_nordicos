/**
 * A small RFC 4180 CSV reader.
 *
 * Written here on purpose rather than pulled from npm: the catalogue is the
 * one place where content written outside this repository (a spreadsheet the
 * shop edits, possibly exported from Google Sheets) enters the build. Fewer
 * third-party lines in that path is fewer lines to trust.
 *
 * Handles: quoted fields, embedded commas, embedded newlines, escaped quotes
 * (""), CRLF, and a UTF-8 BOM. Rejects nothing — validation is the caller's
 * job, and it is done in src/data/catalogo.ts.
 */

export function parseCsv(input: string): string[][] {
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  let i = 0;

  const endField = (): void => {
    row.push(field);
    field = '';
  };
  const endRow = (): void => {
    endField();
    // Skip rows that are entirely empty (a trailing newline, or a blank line
    // left behind by a spreadsheet export).
    if (!(row.length === 1 && row[0] === '')) rows.push(row);
    row = [];
  };

  while (i < text.length) {
    const ch = text[i] as string;

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }

    if (ch === '"' && field === '') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (ch === ',') {
      endField();
      i += 1;
      continue;
    }
    if (ch === '\r') {
      if (text[i + 1] === '\n') i += 1;
      endRow();
      i += 1;
      continue;
    }
    if (ch === '\n') {
      endRow();
      i += 1;
      continue;
    }
    field += ch;
    i += 1;
  }

  if (field !== '' || row.length > 0) endRow();
  return rows;
}

/** Turns a parsed CSV into objects keyed by the header row. */
export function csvToRecords(rows: string[][]): Record<string, string>[] {
  const [header, ...body] = rows;
  if (!header) return [];
  const keys = header.map((h) => h.trim());
  return body.map((cells) => {
    const rec: Record<string, string> = {};
    keys.forEach((k, idx) => {
      rec[k] = (cells[idx] ?? '').trim();
    });
    return rec;
  });
}
