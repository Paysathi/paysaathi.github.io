import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// jsdom has no layout, so it cannot see a column that runs off the screen. On
// 28 Dec 2026 all 71 pages with a comparison table hid their last column at
// 390px, because the table kept its 560px minimum width there. These pin the
// rules that fixed it, and the roles that keep it a table once it is a grid.
const src = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(resolve(src, file), 'utf-8');
const css = read('styles.css');

const start = css.indexOf('@media (max-width: 767px)', css.indexOf('.comparison-disclaimer {'));
const phone = css.slice(start, css.indexOf('\n}', start));

describe('comparison tables on phones', () => {
  it('drops the minimum widths that pushed the last column off the screen', () => {
    expect(phone).toMatch(/\.comparison-table \{[^}]*min-width: 0;/);
    expect(phone).toMatch(/\.comparison-table \.comparison-td \{[^}]*min-width: 0;/);
  });

  it('gives the row name a full line, with the answers in equal columns under it', () => {
    expect(phone).toMatch(/\.comparison-table tr \{[^}]*repeat\(2, minmax\(0, 1fr\)\)/);
    expect(phone).toMatch(/\.comparison-table--ticks tr \{[^}]*repeat\(3, minmax\(0, 1fr\)\)/);
    expect(phone).toMatch(/\.comparison-td--feature \{[^}]*grid-column: 1 \/ -1;/);
  });

  it('keeps the hidden Yes/No labels from widening the page', () => {
    expect(css).toMatch(/\.comparison-table-wrapper \{[^}]*position: relative;/);
  });

  it.each(['components/FeaturePage.jsx', 'components/ComparisonSection.jsx'])(
    '%s stays a table for screen readers',
    (file) => {
      const jsx = read(file);
      for (const role of ['table', 'rowgroup', 'row', 'columnheader', 'rowheader', 'cell']) {
        expect(jsx).toContain(`role="${role}"`);
      }
    }
  );
});
