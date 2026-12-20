import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import MovieList from "./MovieList.jsx";
import { actors } from "../data/actors.js";
import { movies } from "../data/movies.js";

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [onlyOscar, setOnlyOscar] = useState(false);
  const [country, setCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [selectedId, setSelectedId] = useState(null);

  // Task 5: country list built from the data, each country once
  const allCountries = actors.map(actor => actor.country);
  const countries = allCountries.filter(
    (c, index) => allCountries.indexOf(c) === index
  );

  // Tasks 4 + 5: filters that all work together
  const text = query.trim().toLowerCase();

  let shownActors = actors;
  if (onlyOscar) {
    shownActors = shownActors.filter(actor => actor.oscars >= 1);
  }
  if (country !== "all") {
    shownActors = shownActors.filter(actor => actor.country === country);
  }
  if (text !== "") {
    shownActors = shownActors.filter(actor =>
      actor.name.toLowerCase().includes(text)
    );
  }

  // Task 6: sort a copy, so the original actors array stays unchanged
  shownActors = [...shownActors].sort(compareActors);

  function compareActors(a, b) {
    if (sortBy === "age") {
      return b.birthYear - a.birthYear; // youngest first
    }
    if (sortBy === "popularity") {
      return b.popularity - a.popularity;
    }
    if (sortBy === "movies") {
      return b.movieIds.length - a.movieIds.length;
    }
    return a.name.localeCompare(b.name);
  }

  // Task 7: clear button
  const isFiltered = onlyOscar || country !== "all" || text !== "";

  function resetFilters() {
    setQuery("");
    setOnlyOscar(false);
    setCountry("all");
  }

  // Task 8: the selected actor's movies
  const selectedActor = actors.find(actor => actor.id === selectedId);
  const actorMovies = selectedActor
    ? movies.filter(movie => selectedActor.movieIds.includes(movie.id))
    : [];

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

      <div className="toolbar">
        <ActorsToolbar
          query={query}
          onQueryChange={setQuery}
          country={country}
          countries={countries}
          onCountryChange={setCountry}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <button
          className={onlyOscar ? "btn btn--active" : "btn"}
          onClick={() => setOnlyOscar(!onlyOscar)}
        >
          רק זוכי אוסקר
        </button>
        {isFiltered && (
          <button className="btn" onClick={resetFilters}>
            ניקוי
          </button>
        )}
      </div>

      {selectedActor && (
        <section className="actor-movies">
          <MovieList
            title={`הסרטים של ${selectedActor.name}`}
            movies={actorMovies}
          />
          <button
            className="btn actor-movies__close"
            onClick={() => setSelectedId(null)}
          >
            סגירה
          </button>
        </section>
      )}

      <ActorList
        title={`כל השחקנים (${shownActors.length})`}
        actors={shownActors}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </>
  );
}

export default ActorsPage;