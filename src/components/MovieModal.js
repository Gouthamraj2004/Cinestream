import React, { useState, useEffect } from 'react';

const modalBgStyle = {
  position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
  background: "rgba(20,20,20,0.90)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999
};

const modalBoxStyle = {
  background: "#181818", borderRadius: "14px", padding: "32px", color: "#fff",
  minWidth: "320px", maxWidth: "94vw", boxShadow: "0 8px 28px #e5091460", textAlign: "center", position: "relative"
};

const inputStyle = {
  marginBottom: "12px", padding: "11px", borderRadius: "7px", border: "1.2px solid #e50914",
  fontSize: "1.05rem", background: "#151515", color: "#fff", width: "100%"
};

const genres = [
   "Romance", "Comedy", "Thriller", "Action", "Horror", "Sci-Fi", "Crime", "Adventure", "Drama",
  "Mystery", "Fantasy", "War"
];

export default function MovieModal({ open, movie, onClose, onWatchlist, onEdit, onDelete }) {
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState(movie);

  useEffect(() => {
    setEditData(movie);
    setEditMode(false);
  }, [movie, open]);

  if (!open || !movie) return null;

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (onEdit) onEdit(editData);
    setEditMode(false);
  };

  return (
    <div style={modalBgStyle} onClick={onClose}>
      <div style={modalBoxStyle} onClick={e => e.stopPropagation()}>
        {!editMode ? (
          <>
            <img
              src={movie.poster}
              alt={movie.title}
              style={{ borderRadius: 7, width: 200, height: 300, objectFit: 'cover', marginBottom: 18, boxShadow: "0 2px 18px #e5091460" }}
              onError={e => { e.target.src = "https://via.placeholder.com/200x300?text=No+Image"; }}
            />
            <h2 style={{ color: "#e50914" }}>{movie.title}</h2>
            <div style={{ marginBottom: 8, color: "#ccc", fontSize: "1.09rem" }}>
              {movie.type} &bull; {movie.genre} &bull; {movie.year}
            </div>
            <div style={{ fontSize: "1rem", marginBottom: 16, color: "#eee" }}>
              {movie.description}
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 10 }}>
              <button
                onClick={() => { if (onWatchlist) onWatchlist(movie); }}
                style={buttonStyle}
              >+ Watchlist</button>
              <button
                onClick={() => setEditMode(true)}
                style={{ ...buttonStyle, background: "#222" }}
              >Edit</button>
              <button
                onClick={() => { if (onDelete) onDelete(movie._id); }}
                style={{ ...buttonStyle, background: "#d00" }}
              >Delete</button>
              <button
                onClick={onClose}
                style={{ ...buttonStyle, background: "#333" }}
              >Close</button>
            </div>
          </>
        ) : (
          // Edit form
          <form onSubmit={handleEditSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <h2 style={{ color: "#e50914", marginBottom: 8 }}>Edit Movie/Series</h2>
            <input name="title" value={editData.title} onChange={handleEditChange} placeholder="Title" required style={inputStyle} />
            <select name="type" value={editData.type} onChange={handleEditChange} required style={inputStyle}>
              <option value="movie">Movie</option>
              <option value="series">Series</option>
              <option value="show">TV Show</option>
            </select>
            <select name="genre" value={editData.genre} onChange={handleEditChange} required style={inputStyle}>
              <option value="">Select Genre</option>
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <input name="year" value={editData.year} onChange={handleEditChange} placeholder="Year" required type="number" style={inputStyle} />
            <input name="poster" value={editData.poster} onChange={handleEditChange} placeholder="Poster URL" required style={inputStyle} />
            <textarea name="description" value={editData.description} onChange={handleEditChange} placeholder="Description" required style={{ ...inputStyle, minHeight: 59 }} />
            <div style={{ display: "flex", gap: 12, marginTop: 13 }}>
              <button type="submit" style={buttonStyle}>Save</button>
              <button type="button" onClick={() => setEditMode(false)} style={{ ...buttonStyle, background: "#333" }}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const buttonStyle = {
  background: "#e50914", color: "#fff", border: "none", borderRadius: "7px",
  fontSize: "1rem", fontWeight: "bold", padding: "9px 19px",
  cursor: "pointer", boxShadow: "0 2px 6px #e5091411"
};