import { describe, expect, it } from 'vitest';
import { HUBS, findTopic } from '../hubs.js';
import { HUB_POSTS, NO_HUB, topicOfPost, relatedSlugs } from '../hubPosts.js';
import { hubMapProblems } from '../../../scripts/checkHubMap.mjs';

const topics = HUBS.flatMap((h) => h.topics);

describe('hub and spoke map', () => {
  it('gives every post one topic and every topic page a real address', () => {
    expect(hubMapProblems()).toEqual([]);
  });

  it('has 2 main hubs and 2 sub-hubs, each with posts in every topic', () => {
    expect(HUBS.map((h) => h.id)).toEqual(['mobile', 'salesman', 'fmcg', 'agri']);
    for (const t of topics) expect(HUB_POSTS[t.id]?.length, t.id).toBeGreaterThan(0);
  });

  it('relates a post to 3 others in its own topic when the topic is big enough', () => {
    for (const t of topics.filter((x) => HUB_POSTS[x.id].length >= 4)) {
      for (const slug of HUB_POSTS[t.id]) {
        const related = relatedSlugs(slug);
        expect(related).toHaveLength(3);
        expect(related).not.toContain(slug);
        for (const r of related) expect(topicOfPost(r)).toBe(t.id);
      }
    }
  });

  it('fills a small topic from the rest of its hub', () => {
    const [only] = HUB_POSTS['agri-orders'];
    const related = relatedSlugs(only);
    expect(related).toHaveLength(3);
    for (const r of related) expect(findTopic(topicOfPost(r)).hub.id).toBe('agri');
  });

  it('leaves off-topic posts out', () => {
    for (const slug of NO_HUB) expect(relatedSlugs(slug)).toEqual([]);
  });
});
