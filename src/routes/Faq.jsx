import { useState } from 'react';
import Seo from '../components/Seo';
import FAQItem from '../components/FAQItem';
import WhatsAppCTA from '../components/WhatsAppCTA';
import { FAQ_PAGE_ITEMS } from '../data/faqPage';
import { breadcrumbSchema, faqPageSchema } from '../data/schema';

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const schemas = [
    faqPageSchema(FAQ_PAGE_ITEMS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ]),
  ];

  return (
    <>
      <Seo
        title="Takkada FAQ: Price, Features and Data Safety"
        description="Takkada’s starting price, sales and driver management, payment collection, ChatGPT and Claude connectors, data protection and more."
        path="/faq"
        schemas={schemas}
      />
      <main className="faq-section" style={{ paddingTop: '128px' }}>
        <div className="container">
          <div className="section-header">
            <h1 className="section-title">Frequently asked questions</h1>
          </div>
          <div className="faq-list">
            {FAQ_PAGE_ITEMS.map((item, i) => (
              <FAQItem
                key={item.question}
                item={item}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(i === openIndex ? -1 : i)}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <WhatsAppCTA>Ask us on WhatsApp</WhatsAppCTA>
          </div>
        </div>
      </main>
    </>
  );
}

export default Faq;
