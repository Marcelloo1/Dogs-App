
import { useState } from 'react';
import dogsData from '../data/dogs.json';
import DogCard from '../components/DogCard';
import type { Dog } from '../types';

const dogs: Dog[] = dogsData;

function DogsPage() {
  const [search, setSearch] = useState('');

  const filteredDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <h1>Nasze psy</h1>

      <input
        type="text"
        placeholder="Szukaj rasy psa..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filteredDogs.length > 0 ? (
        filteredDogs.map((dog) => (
          <DogCard key={dog.id} dog={dog} />
        ))
      ) : (
        <p>Nie znaleziono psa o takiej nazwie.</p>
      )}
    </main>
  );
}

export default DogsPage;
