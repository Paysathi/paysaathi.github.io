# SEO hub and spoke Implementation Plan

**Goal:** make the site's internal links follow the hub and spoke model.
**Spec:** docs/superpowers/specs/2026-12-31-seo-hub-spoke-design.md

- [ ] `src/data/hubs.js`: `HUBS`, `INDUSTRY_FEATURE`. `src/data/hubPosts.js`: `HUB_POSTS` (topic id to slugs), `NO_HUB`.
- [ ] `src/data/__tests__/hubs.test.js` (first): every post in exactly one topic; topic pages are real routes; related posts stay in topic.
- [ ] `HubTrail` on posts, topic pages and the comparison page; `relatedPostsFor` picks by topic.
- [ ] `HubTopics` block on the four main pages.
- [ ] `scripts/checkHubMap.mjs` in the build chain.

**Review focus:** topic with fewer than 4 posts still shows 3 related; topic page that is itself a post does not link to itself; new post without a topic fails the build.
