// The hub and spoke links (src/data/hubs.js). Two new patterns: a one-line
// trail that sends a page up to its hub and topic, and a topic list that sends
// a main page down to every topic.
import Link from './SiteLink.jsx';
import { INDUSTRY_FEATURE, findTopic, hubForPage, topicForPage } from '../data/hubs.js';

export function HubTrail({ topicId, path }) {
  const { hub, topic } = (topicId ? findTopic(topicId) : topicForPage(path)) ?? {};
  if (!hub) return null;
  const feature = topicId && INDUSTRY_FEATURE[topicId];
  return (
    <nav className="hub-trail" aria-label="Topic">
      <div className="container">
        <Link to={hub.path}>{hub.label}</Link>
        <span aria-hidden="true">›</span>
        {topic.path && topic.path !== path ? (
          <Link to={topic.path}>{topic.label}</Link>
        ) : (
          <span>{topic.label}</span>
        )}
        {feature && feature.path !== path && (
          <>
            <span aria-hidden="true">·</span>
            <Link to={feature.path}>{feature.label}</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export function HubTopics({ path }) {
  const hub = hubForPage(path);
  if (!hub) return null;
  return (
    <nav className="hub-topics" aria-labelledby="hub-topics-heading">
      <div className="container">
        <h2 className="section-title" id="hub-topics-heading">Explore by topic</h2>
        <ul>
          {hub.topics.map((topic) => (
            <li key={topic.id}>
              {topic.path ? (
                <Link to={topic.path}>{topic.label}</Link>
              ) : (
                <span>
                  {topic.label}:{' '}
                  {topic.links.map((link, i) => (
                    <span key={link.path}>
                      {i > 0 && ', '}
                      <Link to={link.path}>{link.label}</Link>
                    </span>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
