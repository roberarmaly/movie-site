import { useState } from "react";
import "./AddMovieForm.css";

function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [duration, setDuration] = useState("");
  const [genre, setGenre] = useState("Action");
  const [rating, setRating] = useState("");
  const [available, setAvailable] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === "") return;

    onAdd({
      title: title.trim(),
      year: Number(year),
      duration: Number(duration),
      genre: genre,
      rating: Number(rating),
      available: available,
    });

    setTitle("");
    setYear("");
    setDuration("");
    setGenre("Action");
    setRating("");
    setAvailable(false);
  }

  return (
    <section className="add-movie">
      <h2 className="add-movie__title">הוספת סרט</h2>

      <form className="add-movie__form" onSubmit={handleSubmit}>
        <label className="add-movie__field add-movie__field--wide">
          <span className="add-movie__label">שם הסרט</span>
          <input
            className="add-movie__input"
            type="text"
            placeholder="למשל Up"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </label>

        <label className="add-movie__field">
          <span className="add-movie__label">שנה</span>
          <input
            className="add-movie__input"
            type="number"
            placeholder="2009"
            value={year}
            onChange={e => setYear(e.target.value)}
          />
        </label>

        <label className="add-movie__field">
          <span className="add-movie__label">אורך (דקות)</span>
          <input
            className="add-movie__input"
            type="number"
            placeholder="96"
            value={duration}
            onChange={e => setDuration(e.target.value)}
          />
        </label>

        <label className="add-movie__field">
          <span className="add-movie__label">ז׳אנר</span>
          <select
            className="add-movie__input"
            value={genre}
            onChange={e => setGenre(e.target.value)}
          >
            <option value="Action">Action</option>
            <option value="Animation">Animation</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Thriller">Thriller</option>
          </select>
        </label>

        <label className="add-movie__field">
          <span className="add-movie__label">דירוג</span>
          <input
            className="add-movie__input"
            type="number"
            step="0.1"
            min="0"
            max="10"
            placeholder="8.3"
            value={rating}
            onChange={e => setRating(e.target.value)}
          />
        </label>

        <label className="add-movie__check">
          <input
            type="checkbox"
            checked={available}
            onChange={e => setAvailable(e.target.checked)}
          />
          זמין לצפייה
        </label>

        <div className="add-movie__actions">
          <button className="btn btn--active" type="submit">
            הוספה לקטלוג
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddMovieForm;