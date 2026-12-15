import './VisitRequests.css';

function VisitRequests({ requests }) {
  return (
    <section className="visit-requests">
      <h3 className="visit-requests__title">Your visit requests</h3>
      <p>Give your name at the front desk when you come in, any Thursday to Sunday, 11 a.m. to 5 p.m.</p>
      <ul className="visit-requests__list">
        {requests.map(request => (
          <li key={request.id}>
            <span className="visit-requests__cat">{request.catName}</span>, for {request.name}
            {' '}(ZIP code {request.zip})
          </li>
        ))}
      </ul>
    </section>
  );
}

export default VisitRequests;
