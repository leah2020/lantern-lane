import './CatCard.css';

function CatCard({ cat }) {
  return (
    <li className="cat-card">
      <img className="cat-card__photo" src={cat.photo} alt={cat.photoAlt}/>
      <h3 className="cat-card__name">{cat.name}</h3>
      <p className="cat-card__facts">{cat.facts}</p>
      <p className="cat-card__about">{cat.about}</p>
    </li>
  );
}

export default CatCard;
