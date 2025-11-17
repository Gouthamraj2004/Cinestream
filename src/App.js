import React, { useState } from 'react';
import MovieList from './components/MovieList';
import AddMovie from './components/AddMovie';
import Toast from './components/Toast';

function App() {
  const [refresh, setRefresh] = useState(false);
  const [toast, setToast] = useState("");

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2300);
  }

  function handleAddMovie() {
    setRefresh(r => !r);
    showToast("Movie added!");
  }

  return (
    <div className="App">
      <Toast message={toast} onClose={() => setToast("")} />
      <HeaderBar />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
        <AddMovie onAdd={handleAddMovie} showToast={showToast} />
        <MovieList key={refresh} showToast={showToast} />
      </main>
    </div>
  );
}

function HeaderBar() {
  return (
    <div className="header-bar">
      <span className="title-text">
        CineStream
      </span>
    </div>
  );
}

export default App;