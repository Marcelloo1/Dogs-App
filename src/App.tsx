
import { useState } from 'react';
import { Link, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import DogsPage from './pages/DogsPage';
import DogDetailsPage from './pages/DogDetailsPage';
import './App.css';

function App() {
  const [favoriteDogIds, setFavoriteDogIds] = useState<number[]>([]);

  const toggleFavorite = (dogId: number) => {
    setFavoriteDogIds((currentFavorites) =>
      currentFavorites.includes(dogId)
        ? currentFavorites.filter((id) => id !== dogId)
        : [...currentFavorites, dogId]
    );
  };

  return (
    <>
      <nav>
        <Link to="/">Strona główna</Link> | <Link to="/dogs">Rasy psów</Link>
      </nav>

      <main>
        <Routes>
          <Route
            path="/dogs/:id"
            element={
              <DogDetailsPage
                favoriteDogIds={favoriteDogIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="/" element={<HomePage />} />

          <Route
            path="/dogs"
            element={<DogsPage favoriteCount={favoriteDogIds.length} />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
