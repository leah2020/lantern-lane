import cats from './cats.js';
import CatCard from './CatCard.jsx';
import VisitRequests from './VisitRequests.jsx';
import VisitModal from './VisitModal.jsx';
import './CatsPage.css';

function CatsPage({ visitRequests, addVisitRequest }) {
  return (
    <div className="cats-page">
      <h2 className="cats-page__title">Meet the cats</h2>
      <p className="cats-page__intro">
        These cats are living with foster families right now, so we know how each one gets along with
        kids, other cats, and busy homes.
      </p>

      <ul className="cats-page__list">
        {cats.map(cat => <CatCard key={cat.name} cat={cat}/>)}
      </ul>

      <section className="cats-page__visit">
        <h3 className="cats-page__visit-title">Meet a cat in person</h3>
        <p className="cats-page__visit-text">
          Tell us which cat you would like to meet, and their foster family will bring them to our adoption room.
        </p>
        <VisitModal onSend={addVisitRequest}/>
      </section>

      {!!visitRequests.length && <VisitRequests requests={visitRequests}/>}
    </div>
  );
}

export default CatsPage;
