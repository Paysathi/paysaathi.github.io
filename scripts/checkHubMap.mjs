// Fails the build when a blog post has no hub topic (src/data/hubPosts.js),
// or when the map names a post or a blog topic page that does not exist.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { HUBS } from '../src/data/hubs.js';
import { HUB_POSTS, NO_HUB } from '../src/data/hubPosts.js';

const blogDir = resolve(dirname(fileURLToPath(import.meta.url)), '../content/blog');

export function hubMapProblems() {
  const slugs = readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => matter(readFileSync(resolve(blogDir, f), 'utf-8')).data.slug ?? f.slice(0, -3));
  const known = new Set(slugs);
  const listed = [...Object.values(HUB_POSTS).flat(), ...NO_HUB];
  const seen = new Set();
  const problems = [];
  for (const slug of listed) {
    if (seen.has(slug)) problems.push(`listed twice: ${slug}`);
    if (!known.has(slug)) problems.push(`no such post: ${slug}`);
    seen.add(slug);
  }
  for (const slug of slugs) {
    if (!seen.has(slug)) problems.push(`no hub topic: ${slug} (add it to src/data/hubPosts.js)`);
  }
  const topicIds = new Set(HUBS.flatMap((h) => h.topics.map((t) => t.id)));
  for (const id of Object.keys(HUB_POSTS)) {
    if (!topicIds.has(id)) problems.push(`unknown topic: ${id}`);
  }
  for (const { path } of HUBS.flatMap((h) => h.topics)) {
    if (path?.startsWith('/blog/') && !known.has(path.slice(6))) problems.push(`no such topic page: ${path}`);
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const problems = hubMapProblems();
  if (problems.length) {
    console.error(`Hub map check failed:\n  ${problems.join('\n  ')}`);
    const topics = HUBS.map((h) => `  ${h.label}: ${h.topics.map((t) => t.id).join(', ')}`).join('\n');
    console.error(
      `\nEvery blog post must sit under one main page and one topic. Ask the author which one,\n` +
        `then add the post slug to that topic in src/data/hubPosts.js.\n${topics}`
    );
    process.exit(1);
  }
  console.log('Hub map check passed.');
}
