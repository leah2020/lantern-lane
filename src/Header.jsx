import GlobalNav from './GlobalNav.jsx';
import './Header.css';

function Header({ page, goToPage }) {
  return (
    <header className="header">
      {/* Lines the header up with the page content */}
      <div className="header__inner">
        <h1 className="header__title">Lantern Lane Cat Rescue</h1>
        <GlobalNav className="header__nav" page={page} goToPage={goToPage}/>
      </div>
    </header>
  );
}

export default Header;
