'use client';
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

interface FAQItem {
  id: number;
  category_en: string;
  category_az: string;
  question_en: string;
  question_az: string;
  answer_en: string;
  answer_az: string;
}

export default function FAQList({ faqs }: { faqs: FAQItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const params = useParams();
  const lang = (Array.isArray(params?.lang) ? params.lang[0] : params?.lang) || 
               (Array.isArray(params?.locale) ? params.locale[0] : params?.locale) || 'en';

  const categories = useMemo(() => {
    const allCats = faqs.map(item => (lang === 'en' ? item.category_en : item.category_az));
    return ['all', ...Array.from(new Set(allCats))];
  }, [faqs, lang]);
  
  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'all') return faqs;
    return faqs.filter(item => {
      const currentCat = lang === 'en' ? item.category_en : item.category_az;
      return currentCat === activeCategory;
    });
  }, [faqs, activeCategory, lang]);

  if (!faqs || faqs.length === 0) {
    return <p className="faq-no-data">No data found.</p>;
  }

  return (
    <div className="faq-container-block">
      <div className="faq-filter-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`faq-tab-btn ${activeCategory === cat ? 'is-active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat === 'all' ? (lang === 'en' ? 'All' : 'Hamısı') : cat}
          </button>
        ))}
      </div>

      <div className="faq-list-container">
        {filteredFaqs.map((item) => {
          const currentTitle = lang === 'en' ? item.question_en : item.question_az;
          const currentContent = lang === 'en' ? item.answer_en : item.answer_az;

          return (
            <div key={item.id} className="faq-item-group">
              <div className="accordion">
                <details className="accordion-item" name="faqAccordion">
                  <summary className="accordion-header">
                    <span>{currentTitle}</span>
                    <FaChevronDown className="accordion-icon" size={14} />
                  </summary>
                  <div className="accordion-body">
                    <p>{currentContent}</p>
                  </div>
                </details>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}