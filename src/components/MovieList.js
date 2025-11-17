import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css';
import MovieModal from './MovieModal';

const BASE_URL = 'https://cinestream-backend-qznj.onrender.com';

const genres = [
  "Romance", "Comedy", "Thriller", "Action", "Horror", "Sci-Fi", "Crime", "Adventure", "Drama",
  "Mystery", "Fantasy", "War"
];
const types = ["", "movie", "series", "show"];

const MovieList = ({ showToast }) => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [type, setType] = useState('');
  const [selected, setSelected] = useState(null);
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const fetchMovies = () => {
    axios.get(`${BASE_URL}/api/movies`)
      .then((response) => setMovies(response.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const filtered = movies.filter((movie) => {
    return (
      (movie.title.toLowerCase().includes(search.toLowerCase())) &&
      (genre ? movie.genre === genre : true) &&
      (type ? movie.type === type : true)
    );
  });

  const addToWatchlist = (movie) => {
    if (watchlist.find(m => m._id === movie._id)) return;
    const newList = [...watchlist, movie];
    setWatchlist(newList);
    localStorage.setItem('watchlist', JSON.stringify(newList));
    if (showToast) showToast("Added to watchlist!");
  };

  const removeFromWatchlist = (id) => {
    const updatedList = watchlist.filter(m => m._id !== id);
    setWatchlist(updatedList);
    localStorage.setItem('watchlist', JSON.stringify(updatedList));
    if (showToast) showToast("Removed from watchlist");
  };

  const editMovie = (editData) => {
    axios.put(`${BASE_URL}/api/movies/${editData._id}`, editData)
      .then(() => {
        fetchMovies();
        setSelected(editData);
        if (showToast) showToast("Edits saved!");
      })
      .catch(() => {
        if (showToast) showToast("Error saving edits.");
      });
  };

  const deleteMovie = (id) => {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;
    axios.delete(`${BASE_URL}/api/movies/${id}`)
      .then(() => {
        fetchMovies();
        setSelected(null);
        if (showToast) showToast("Movie deleted!");
      })
      .catch(() => {
        if (showToast) showToast("Error deleting movie!");
      });
  };

  const isInWatchlist = (movie) =>
    !!watchlist.find(m => m._id === movie._id);

  const MovieCard = ({ movie, watchlistMode }) => (
    <div className="movie-card" title={movie.title} onClick={() => setSelected(movie)}>
      <div className="card-image-wrap">
        <img
          className="movie-poster"
          src={movie.poster}
          alt={movie.title}
          onError={e => { e.target.src = "https://via.placeholder.com/240x320?text=No+Image"; }}
        />
        <div className="overlay-actions">
          {watchlistMode ? (
            <button
              className="remove-watchlist-btn"
              onClick={e => { e.stopPropagation(); removeFromWatchlist(movie._id); }}
            >Remove</button>
          ) : !isInWatchlist(movie) && (
            <button
              className="add-watchlist-btn"
              onClick={e => { e.stopPropagation(); addToWatchlist(movie); }}
            >+ Watchlist</button>
          )}
        </div>
      </div>
      <div className="movie-title">{movie.title}</div>
      <div className="movie-meta">{movie.year}</div>
      <div className="chip-list">
        <span className="chip genre-chip">{movie.genre}</span>
        <span className="chip type-chip">{movie.type}</span>
      </div>
      <div className="movie-desc">{movie.description}</div>
    </div>
  );

  return (
    <div>
      <h2 className="section-title">CineStream Movie & Series Catalog</h2>
      <div className="filter-row">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={genre} onChange={e => setGenre(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select value={type} onChange={e => setType(e.target.value)}>
          {types.map(t => (
            <option key={t} value={t}>{t === "" ? "All Types" : t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>
      </div>
      <div className="movie-row">
        {filtered.length === 0 ? (
          <div style={{ color: "#e50914", fontWeight: "bold", fontSize: "1.15rem", paddingTop: "10px" }}>
            No movies found.
          </div>
        ) : (
          filtered.map(movie => <MovieCard movie={movie} key={movie._id} watchlistMode={false} />)
        )}
      </div>
      <MovieModal
        open={!!selected}
        movie={selected}
        onClose={() => setSelected(null)}
        onWatchlist={addToWatchlist}
        onEdit={editMovie}
        onDelete={deleteMovie}
      />
      <h3 className="section-title watchlist-title">Your Watchlist</h3>
      <div className="movie-row">
        {watchlist.length === 0 ? (
          <div style={{ color: "#fff", fontSize: "1.09rem" }}>No movies added to watchlist yet.</div>
        ) : (
          watchlist.map(movie => <MovieCard movie={movie} key={movie._id} watchlistMode={true} />)
        )}
      </div>
    </div>
  );
};

export default MovieList;