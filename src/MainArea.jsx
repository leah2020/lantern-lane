import HomePage from './HomePage.jsx';
import CatsPage from './CatsPage.jsx';
import FaqPage from './FaqPage.jsx';
import './MainArea.css';

// Not called Main because main.jsx already exists
function MainArea({ page, goToPage, visitRequests, addVisitRequest }) {
  return (
    <main className="main">
      {page === '#/' && <HomePage goToPage={goToPage}/>}
      {page === '#/cats' && <CatsPage visitRequests={visitRequests} addVisitRequest={addVisitRequest}/>}
      {page === '#/faq' && <FaqPage/>}
    </main>
  );
}

export default MainArea;
