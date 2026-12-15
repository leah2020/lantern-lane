import { useState } from 'react';
import menu from './menu.js';
import './GlobalNav.css';

function GlobalNav({ className = '', page, goToPage }) {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  function handleLinkClick(e) {
    // Close the menu so it isn't left open on the new page
    setMenuIsOpen(false);
    goToPage(e);
  }

  // Siblings, so the header grid can give the nav its own row
  return (
    <>
      <button
        className="global-nav__toggle"
        type="button"
        aria-expanded={menuIsOpen}
        onClick={() => setMenuIsOpen(current => !current)}
      >
        Menu
      </button>
      <nav className={`global-nav ${className}`} aria-label="Main">
        {/* Always rendered; the CSS decides when it shows */}
        <ul className={menuIsOpen ? 'global-nav__list global-nav__list--open' : 'global-nav__list'}>
          {menu.map(item => (
            <li key={item.hash} className="global-nav__item">
              <a
                className="global-nav__link"
                href={item.hash}
                aria-current={item.hash === page ? 'page' : null}
                onClick={handleLinkClick}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default GlobalNav;
