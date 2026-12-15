import { useId, useState } from 'react';
import faq, { faqTopics } from './faq.js';
import AccordionSection from './AccordionSection.jsx';
import './FaqPage.css';

function FaqPage() {
  const id = useId();
  const [searchText, setSearchText] = useState('');
  const [topic, setTopic] = useState('all');
  // Keyed by question so a section stays open when the filters hide and show it
  const [openQuestions, setOpenQuestions] = useState({});

  const searchTerm = searchText.trim().toLowerCase();
  const shownItems = faq.filter(item => {
    const matchesTopic = topic === 'all' || item.topic === topic;
    const matchesSearch = `${item.question} ${item.answer}`.toLowerCase().includes(searchTerm);
    return matchesTopic && matchesSearch;
  });

  function handleFilterSubmit(e) {
    // Enter in the search box submits the form; stop the page reload
    e.preventDefault();
  }

  function toggleQuestion(question) {
    setOpenQuestions(current => ({ ...current, [question]: !current[question] }));
  }

  return (
    <div className="faq-page">
      <h2 className="faq-page__title">Adoption FAQ</h2>
      <p className="faq-page__intro">
        Answers to what people ask us most. Open a question to read its answer, or search and pick a
        topic to find one faster.
      </p>

      <form className="faq-page__filters" action="/faq" method="get" onSubmit={handleFilterSubmit}>
        <div>
          <label className="faq-page__label" htmlFor={`${id}-search`}>Search the questions</label>
          <input
            className="faq-page__input"
            id={`${id}-search`}
            name="search"
            type="search"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
        </div>
        <div>
          <label className="faq-page__label" htmlFor={`${id}-topic`}>Topic</label>
          <select
            className="faq-page__input"
            id={`${id}-topic`}
            name="topic"
            value={topic}
            onChange={e => setTopic(e.target.value)}
          >
            <option value="all">All topics</option>
            {faqTopics.map(faqTopic => (
              <option key={faqTopic.value} value={faqTopic.value}>{faqTopic.label}</option>
            ))}
          </select>
        </div>
      </form>

      <p className="faq-page__count">Showing {shownItems.length} of {faq.length} questions</p>

      {shownItems.length ? (
        <ul className="faq-page__list">
          {shownItems.map(item => (
            <li className="faq-page__item" key={item.question}>
              <AccordionSection
                title={item.question}
                isOpen={!!openQuestions[item.question]}
                onToggle={() => toggleQuestion(item.question)}
              >
                <p>{item.answer}</p>
              </AccordionSection>
            </li>
          ))}
        </ul>
      ) : (
        <p className="faq-page__empty">
          No questions match your search. Try a different word, or choose All topics.
        </p>
      )}
    </div>
  );
}

export default FaqPage;
