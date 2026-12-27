import { Link } from "react-router";

function GenresPage({ movies }) {
  const genres = movies
    .map(movie => movie.genre)
    .filter((genre, index, all) => all.indexOf(genre) === index);

  function getCountText(genre) {
    const count = movies.filter(movie => movie.genre === genre).length;
    return count === 1 ? "סרט אחד" : `${count} סרטים`;
  }

  return (
    <>
      <section className="page__intro">
        <h1>ז׳אנרים</h1>
        <p>בחרו ז׳אנר וראו את כל הסרטים שלו.</p>
      </section>

      <div className="genres-grid">
        {genres.map(genre => (
          <Link className="genre-tile" key={genre} to={`/genres/${genre}`}>
            <span className="genre-tile__name">{genre}</span>
            <span className="genre-tile__count">{getCountText(genre)}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

export default GenresPage;
