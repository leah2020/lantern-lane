import aliPhoto from './assets/ali.jpg';
import './HomePage.css';

function HomePage({ goToPage }) {
  return (
    <div className="home-page">
      <section className="home-page__intro">
        <h2 className="home-page__title">Every cat here is waiting in a real home</h2>
        <p className="home-page__lead">
          Lantern Lane is a small, volunteer-run cat rescue. Our cats live with foster families until they
          are adopted, so we can tell you who each cat really is before you meet.
        </p>
        <a className="cta" href="#/cats" onClick={goToPage}>Meet the cats</a>
      </section>

      <section className="home-page__story">
        <img
          className="home-page__photo"
          src={aliPhoto}
          alt="A brown tabby cat with a white chest, sitting on a wooden floor and looking up with wide green eyes"
        />
        <div className="home-page__story-text">
          <h3 className="home-page__story-title">Ali found a home</h3>
          <p>
            Ali came to us this spring, nervous around new people. Their foster family gave them a quiet
            room and plenty of time, and two months later Ali was adopted. Today they watch the birds from
            a sunny window of their own.
          </p>
          <p>
            Wondering what adoption involves? Read our <a href="#/faq" onClick={goToPage}>adoption FAQ</a>.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
