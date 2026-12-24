import fs from 'node:fs';
import path from 'node:path';

export type ZoosaicDocName = 'privacy-policy' | 'terms-of-service';

export type ZoosaicDoc = {
  /** The file's `#` heading, as written. */
  title: string;
  /** The date as written in the file's `_Last updated: …_` line. */
  lastUpdated: string;
  /** The same date as YYYY-MM-DD, when it is written like "24 December 2026". */
  lastUpdatedIso?: string;
  /** The rest of the file, untouched. */
  body: string;
};

const TITLE_RE = /^# (.+?)[ \t]*(?:\r?\n|$)/m;
const LAST_UPDATED_RE = /^_Last updated: (.+?)_[ \t]*(?:\r?\n|$)/m;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** `24 December 2026` -> `2026-12-24`; undefined if the date is written another way. */
function toIsoDate(text: string): string | undefined {
  const match = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(text.trim());
  const month = match ? MONTHS.indexOf(match[2]) + 1 : 0;
  if (!match || month === 0) return undefined;
  return `${match[3]}-${String(month).padStart(2, '0')}-${match[1].padStart(2, '0')}`;
}

/**
 * Reads one of the Zoosaic legal documents, the same way src/lib/moonmender.ts
 * reads Moonmender's: only the `#` title and the "Last updated" line are lifted
 * out, for the page header, and the rest is rendered as written. A file missing
 * either fails the build, rather than shipping a policy page without a title or
 * a date.
 */
export function getZoosaicDoc(name: ZoosaicDocName): ZoosaicDoc {
  const file = `content/zoosaic/${name}.md`;
  const raw = fs.readFileSync(path.join(process.cwd(), file), 'utf8');

  const title = TITLE_RE.exec(raw);
  if (!title) throw new Error(`${file}: missing the "# Title" line`);
  const lastUpdated = LAST_UPDATED_RE.exec(raw);
  if (!lastUpdated) throw new Error(`${file}: missing the "_Last updated: <date>_" line`);

  return {
    title: title[1],
    lastUpdated: lastUpdated[1],
    lastUpdatedIso: toIsoDate(lastUpdated[1]),
    body: raw.replace(TITLE_RE, '').replace(LAST_UPDATED_RE, ''),
  };
}
