import "./ActorCard.css";

function ActorCard({
  id,
  isSelected,
  onSelect,
  name,
  birthYear,
  country,
  popularity,
  oscars,
  photo,
  movieCount,
}) {
  const age = new Date().getFullYear() - birthYear;
  const moviestext =
    movieCount === 1 ? " one movie " : movieCount + " movies in the catalog ";

  const className = isSelected
    ? "actor-card actor-card--clickable actor-card--selected"
    : "actor-card actor-card--clickable";

  return (
    <article className={className} onClick={() => onSelect(id)}>
      <img className="actor-card__photo" src={photo} alt={name} />
      <div className="actor-card__body">
        <h3 className="actor-card__name">{name}</h3>
        <p className="actor-card__meta">
          {country} · גיל {age}
        </p>
        <p>{moviestext}</p>
        <div className="actor-card__footer">
          <span className="actor-card__popularity">פופולריות {popularity}</span>
          {oscars > 0 && <span className="actor-card__oscar">🏆 {oscars}</span>}
        </div>
      </div>
    </article>
  );
}

export default ActorCard;