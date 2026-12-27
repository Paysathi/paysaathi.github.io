import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('vite-react-ssg', () => ({
  Head: ({ children }) => children,
  ClientOnly: ({ children }) => children,
}));

import { PhoneModalProvider } from '../../context/PhoneModalContext';
import AiAssistant from '../AiAssistant';
import LegalPrivacy from '../LegalPrivacy';
import { routeMetadata } from '../../data/siteMetadata';

afterEach(cleanup);

const renderIn = (el) => render(
    <MemoryRouter>
      <PhoneModalProvider>{el}</PhoneModalProvider>
    </MemoryRouter>
  ).container;

// Claude's app directory links to /ai-assistant for the connector's docs, and
// Anthropic rejects a connector whose privacy policy does not cover it. Both pages must stay.
describe('AI assistant docs page', () => {
  it('is in the sitemap, says how to get the setup steps and shows no web address', () => {
    expect(routeMetadata.some((r) => r.path === '/ai-assistant')).toBe(true);
    // The article only: the structured data beside it holds the page's own address.
    const text = renderIn(<AiAssistant />).querySelector('article').textContent;
    expect(text).toContain('Ask us for the setup steps');
    expect(text).not.toContain('://');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://takkada.com/ai-assistant/'
    );
  });

  it('is covered by the privacy policy', () => {
    const privacy = renderIn(<LegalPrivacy />);
    expect(privacy.textContent).toContain('AI assistant connections');
    expect(privacy.querySelector('a[href="/ai-assistant/"]')).not.toBeNull();
  });
});
