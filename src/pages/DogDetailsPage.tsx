
import { Link, useParams } from 'react-router';
import dogsData from '../data/dogs.json';
import type { Dog } from '../types';

const dogs: Dog[] = dogsData;

interface DogDetailsPageProps {
  favoriteDogIds: number[];
  onToggleFavorite: (dogId: number) => void;
}

function DogDetailsPage({
  favoriteDogIds,
  onToggleFavorite,
}: DogDetailsPageProps) {
  const { id } = useParams();

  const dog = dogs.find((item) => item.id === Number(id));

  if (!dog) {
    return (
      <main>
        <h1>Nie znaleziono psa</h1>
        <Link to="/dogs">Wróć do listy psów</Link>
      </main>
    );
  }

  const isFavorite = favoriteDogIds.includes(dog.id);

  return (
    <main>
      <h1>{dog.name}</h1>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price} PLN</p>
      <p>Opis: {dog.description}</p>

      <button onClick={() => onToggleFavorite(dog.id)}>
        {isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
      </button>

      <br />
      <br />

      <Link to="/dogs">Wróć do listy psów</Link>
    </main>
  );
}

export default DogDetailsPage;
