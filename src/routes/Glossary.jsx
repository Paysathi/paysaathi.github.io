import Link from '../components/SiteLink.jsx';
import Seo from '../components/Seo';
import { GLOSSARY_GROUPS } from '../data/glossary';
import { absoluteUrl, breadcrumbSchema } from '../data/schema';
import './Glossary.css';

const TITLE = 'Distribution and GST Glossary | Takkada';
const DESCRIPTION =
  'Plain meanings of the words distributors use every day: beat, sales order, godown, ageing report, DSO, e-invoice, e-way bill, ladder discount and more.';

const slug = (term) => term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Glossary() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: TITLE,
      url: absoluteUrl('/glossary'),
      hasDefinedTerm: GLOSSARY_GROUPS.flatMap((g) => g.terms).map((item) => ({
        '@type': 'DefinedTerm',
        name: item.term,
        description: item.meaning,
      })),
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
    ]),
  ];

  return (
    <>
      <Seo title={TITLE} description={DESCRIPTION} path="/glossary" schemas={schemas} />
      <main className="glossary">
        <header>
          <h1>Glossary</h1>
          <p>The words used in distribution, billing and collections, in plain language.</p>
          <nav aria-label="Glossary sections">
            {GLOSSARY_GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`}>{g.title}</a>
            ))}
          </nav>
        </header>
        {GLOSSARY_GROUPS.map((g) => (
          <section key={g.id} id={g.id}>
            <h2>{g.title}</h2>
            <dl>
              {g.terms.map((item) => (
                <div key={item.term} id={slug(item.term)}>
                  <dt>{item.term}</dt>
                  <dd>
                    {item.meaning}
                    {item.to && (
                      <>
                        {' '}
                        <Link to={item.to} aria-label={`More about ${item.term}`}>Read more</Link>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </main>
    </>
  );
}

export default Glossary;
