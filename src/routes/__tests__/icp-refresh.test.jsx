import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

vi.mock('vite-react-ssg', () => ({
  Head: ({ children }) => children,
  ClientOnly: ({ children }) => children,
}));

import WhatsAppInvoice from '../WhatsAppInvoice';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

afterEach(cleanup);

function renderPage() {
  return render(
    <MemoryRouter>
      <WhatsAppInvoice />
    </MemoryRouter>
  );
}

// Written for /mobile-tally (Phase 3 row 8), which was folded into
// /tally-on-mobile on 2026-12-27. /whatsapp-invoice-tally is the page on the
// same template that carries an answer block and related posts now, so the same
// checks run on it.

describe('/whatsapp-invoice-tally on the older page template', () => {
  it('opens with a front-loaded answer directly under the h1', () => {
    const { container } = renderPage();
    const answer = container.querySelector('.feature-answer');
    expect(answer).not.toBeNull();

    // It must actually answer, not tease. The band matches the feature pages.
    const words = answer.textContent.trim().split(/\s+/);
    expect(words.length).toBeGreaterThanOrEqual(40);
    expect(words.length).toBeLessThanOrEqual(60);

    // And it must come before the walk-through content, because the value of
    // the block is being in the first 30% of the page.
    const h1 = container.querySelector('h1');
    expect(h1.compareDocumentPosition(answer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const firstH2 = container.querySelector('h2');
    expect(answer.compareDocumentPosition(firstH2) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('links out to blog posts that exist, under the titles they really carry', () => {
    const { container } = renderPage();
    const links = [...container.querySelectorAll('.feature-related-list a')];
    expect(links.length).toBeGreaterThanOrEqual(3);

    for (const link of links) {
      const slug = link.getAttribute('href').replace('/blog/', '').replace(/\/$/, '');
      const file = resolve(repoRoot, `content/blog/${slug}.md`);
      expect(existsSync(file), `${slug} has no post on disk`).toBe(true);
      const title = readFileSync(file, 'utf-8').match(/^title:\s*"?(.+?)"?\s*$/m)?.[1];
      expect(link.textContent).toContain(title);
    }
  });

  // Both of these shipped in the page's FAQ copy and were live on takkada.com.
  it('names no retired plan', () => {
    const { container } = renderPage();
    const text = container.textContent;
    for (const retired of ['Voucher Model', 'Collections Model', 'Full Access', 'View Only']) {
      expect(text).not.toContain(retired);
    }
    // The specific wording that was live: "the Voucher and Collections plans".
    expect(text).not.toMatch(/Voucher and Collections plans/i);
  });

  it('quotes no price of its own in the FAQ', () => {
    const { container } = renderPage();
    // Scoped to the FAQ deliberately. CLAUDE.md §5 *wants* rupee amounts as
    // proof points, which is what the scenario paragraph uses them for
    // ("a UPI credit of ₹38,000"). §3 is the narrower rule: a price must be
    // derived from the rate card, never typed. The defect this catches is the
    // one that was live here, a hand-written extra-user rate in an answer.
    // The FAQ prints prices through formatInr, so the check is on the source:
    // no rupee figure may be typed into the page file.
    const faq = container.querySelector('.faq-list');
    expect(faq).not.toBeNull();
    const source = readFileSync(resolve(repoRoot, 'src/routes/WhatsAppInvoice.jsx'), 'utf-8');
    expect(source).not.toMatch(/₹|\\u20B9/);
  });
});
