import './AccordionSection.css';

function AccordionSection({ title, isOpen, onToggle, children }) {
  return (
    <div className="accordion-section">
      <h3 className="accordion-section__heading">
        <button
          className="accordion-section__toggle"
          type="button"
          aria-expanded={isOpen}
          onClick={onToggle}
        >
          {title}
        </button>
      </h3>
      {isOpen && <div className="accordion-section__panel">{children}</div>}
    </div>
  );
}

export default AccordionSection;
