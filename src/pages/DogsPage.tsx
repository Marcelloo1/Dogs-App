
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import dogsData from '../data/dogs.json';
import DogCard from '../components/DogCard';
import type { Dog } from '../types';

const dogs: Dog[] = dogsData;

interface DogsPageProps {
  favoriteCount: number;
}

function DogsPage({ favoriteCount }: DogsPageProps) {
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const size = searchParams.get('size') || 'all';
  const sortBy = searchParams.get('sort') || '';

  const updateSearchParam = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);

    if (value === '' || value === 'all') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }

    setSearchParams(newParams);
  };

  const filteredDogs = dogs.filter((dog) => {
    const matchesSearch = dog.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesSize =
      size === 'small'
        ? dog.weight <= 5
        : size === 'medium'
          ? dog.weight > 5 && dog.weight <= 10
          : size === 'large'
            ? dog.weight > 10
            : true;

    return matchesSearch && matchesSize;
  });

  const sortedDogs = [...filteredDogs].sort((a, b) => {
    switch (sortBy) {
      case 'name-asc':
        return a.name.localeCompare(b.name, 'pl');
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <main>
      <h1>Nasze psy</h1>

      <p>Ulubione rasy: {favoriteCount}</p>

      <input
        type="text"
        placeholder="Szukaj rasy psa..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <select
        value={size}
        onChange={(event) => updateSearchParam('size', event.target.value)}
      >
        <option value="all">Wszystkie wielkości</option>
        <option value="small">Małe (do 5 kg)</option>
        <option value="medium">Średnie (5–10 kg)</option>
        <option value="large">Duże (powyżej 10 kg)</option>
      </select>

      <select
        value={sortBy}
        onChange={(event) => updateSearchParam('sort', event.target.value)}
      >
        <option value="">Domyślna kolejność</option>
        <option value="name-asc">Nazwa: A–Z</option>
        <option value="price-asc">Cena: od najniższej</option>
        <option value="price-desc">Cena: od najwyższej</option>
      </select>

      {sortedDogs.length > 0 ? (
        sortedDogs.map((dog) => (
          <DogCard key={dog.id} dog={dog} />
        ))
      ) : (
        <p>Nie znaleziono psów.</p>
      )}
    </main>
  );
}

export default DogsPage;
