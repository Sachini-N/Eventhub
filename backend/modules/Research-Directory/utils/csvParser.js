/**
 * RFC-4180 compliant CSV parser supporting multiline quoted fields,
 * escaped quotes (""), CRLF/LF line endings, and UTF-8 BOM.
 */
function parseCsvRows(csvText) {
  if (!csvText || typeof csvText !== 'string') {
    return [];
  }

  const text = csvText.charCodeAt(0) === 0xfeff ? csvText.slice(1) : csvText;
  const rows = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') {
        i += 1;
      }
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else if (ch === '\n') {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows;
}

/**
 * Converts a 2D array of rows (with row 0 as headers) into key-value objects,
 * filtering out completely empty trailing or blank rows.
 */
function rowsToRecords(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return [];
  }

  const headers = rows[0].map((header) => String(header ?? '').trim());
  const records = [];

  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    if (!Array.isArray(row)) {
      continue;
    }

    const isEmptyRow = row.every((cell) => String(cell ?? '').trim() === '');
    if (isEmptyRow) {
      continue;
    }

    const record = {};
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (!key) continue;
      record[key] = row[c] ?? '';
    }
    records.push(record);
  }

  return records;
}

function parseCsv(csvText) {
  return rowsToRecords(parseCsvRows(csvText));
}

module.exports = {
  parseCsvRows,
  rowsToRecords,
  parseCsv,
};

