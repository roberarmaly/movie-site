import { NavLink } from "react-router";

function GenresNav({ movies }) {
  const firstMovies = movies.filter(movie =>
    movies.find(other => other.genre === movie.genre) === movie
  );
  const genres = firstMovies.map(movie => movie.genre);

  return (
    <nav className="genres-nav">
      {genres.map(genre => (
        <NavLink className="btn" key={genre} to={`/genres/${genre}`}>
          {genre}
        </NavLink>
      ))}
    </nav>
  );
}

export default GenresNav;
