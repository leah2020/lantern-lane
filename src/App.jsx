import { useState, useEffect } from 'react';
import menu from './menu.js';
import Header from './Header.jsx';
import MainArea from './MainArea.jsx';
import Footer from './Footer.jsx';
import './App.css';

const HOME_HASH = '#/';

function App() {
  const [page, setPage] = useState(window.location.hash || HOME_HASH);
  const [visitRequests, setVisitRequests] = useState([]);

  useEffect(() => {
    function handlePopState() {
      setPage(window.location.hash || HOME_HASH);
    }

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Unknown hashes (typos, old links) fall back to the home page
  const shownPage = menu.some(item => item.hash === page) ? page : HOME_HASH;

  function goToPage(e) {
    e.preventDefault();
    const hash = e.target.hash;
    window.history.pushState(null, '', hash);
    setPage(hash);
    // Start the new page at the top, like a normal page load
    window.scrollTo(0, 0);
  }

  function addVisitRequest(request) {
    // Requests are never deleted, so the count works as a unique key
    setVisitRequests(current => [...current, { ...request, id: current.length + 1 }]);
  }

  return (
    <div className="app">
      <Header page={shownPage} goToPage={goToPage}/>
      <MainArea
        page={shownPage}
        goToPage={goToPage}
        visitRequests={visitRequests}
        addVisitRequest={addVisitRequest}
      />
      <Footer/>
    </div>
  );
}

export default App;
