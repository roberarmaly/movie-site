import ActorCard from "./ActorCard.jsx";
import "./ActorList.css";

function ActorList({ title, actors, selectedId, onSelect }) {
  return (
    <section className="actor-list">
      <h2 className="actor-list__title">{title}</h2>
      {actors.length > 0 ? (
        <div className="actor-list__grid">
          {actors.map(actor => (
            <ActorCard
              key={actor.id}
              id={actor.id}
              isSelected={actor.id === selectedId}
              onSelect={onSelect}
              name={actor.name}
              birthYear={actor.birthYear}
              country={actor.country}
              popularity={actor.popularity}
              oscars={actor.oscars}
              photo={actor.photo}
              movieCount={actor.movieIds.length}
            />
          ))}
        </div>
      ) : (
        <p className="actor-list__empty">
          לא נמצאו שחקנים. נסו לשנות את החיפוש או את הסינון.
        </p>
      )}
    </section>
  );
}

export default ActorList;