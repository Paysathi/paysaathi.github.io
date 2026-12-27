import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('vite-react-ssg', () => ({ Head: ({ children }) => children, ClientOnly: ({ children }) => children }));
vi.mock('../../data/siteContent', async (importOriginal) => {
  const m = await importOriginal();
  return {
    ...m,
    pricing: {
      ...m.pricing,
      plans: m.pricing.plans.map((p) => (p.plan === 'Pro' ? { ...p, annualPrice: 7000 } : p)),
      addons: m.pricing.addons.map((a) => (a.label === 'Own WhatsApp number' ? { ...a, annualPrice: 2600 } : a)),
    },
  };
});

import WhatsAppInvoice from '../WhatsAppInvoice';

describe('WhatsAppInvoice FAQ price', () => {
  it('is derived from the Pro plan and the own-number add-on, never hand-typed', () => {
    const { container } = render(<MemoryRouter><WhatsAppInvoice /></MemoryRouter>);
    expect(container.textContent).toContain('Pro (₹7,000 a year + GST)');
    expect(container.textContent).toContain('Own WhatsApp number add-on (₹2,600 a year + GST)');
    expect(container.textContent).not.toContain('₹6,480');
    expect(container.textContent).not.toContain('₹2,500');
  });
});
