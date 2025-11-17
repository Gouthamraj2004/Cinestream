import React, { useState } from 'react';
import axios from 'axios';

const BASE_URL = 'https://cinestream-backend-qznj.onrender.com';

const initialState = {
  title: '',
  type: 'movie',
  genre: '',
  year: '',
  poster: '',
  description: '',
};

const genres = [
  "Romance", "Comedy", "Thriller", "Action", "Horror", "Sci-Fi", "Crime", "Adventure", "Drama",
  "Mystery", "Fantasy", "War"
];

const AddMovie = ({ onAdd, showToast }) => {
  const [movie, setMovie] = useState(initialState);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${BASE_URL}/api/movies`, movie);
      if (showToast) showToast("Movie added!");
      setMovie(initialState);
      if (onAdd) onAdd();
    } catch (err) {
      if (showToast) showToast("Error: Could not add movie");
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <h3>Add Movie/Series</h3>
      <input name="title" value={movie.title} onChange={handleChange} placeholder="Title" required />
      <select name="type" value={movie.type} onChange={handleChange} required>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="show">TV Show</option>
      </select>
      <select name="genre" value={movie.genre} onChange={handleChange} required>
        <option value="">Select Genre</option>
        {genres.map(g =>
          <option key={g} value={g}>{g}</option>
        )}
      </select>
      <input name="year" value={movie.year} onChange={handleChange} placeholder="Year" required type="number" />
      <input name="poster" value={movie.poster} onChange={handleChange} placeholder="Poster URL" required />
      <textarea name="description" value={movie.description} onChange={handleChange} placeholder="Description" required rows={3} />
      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Movie"}
      </button>
    </form>
  );
};

export default AddMovie;