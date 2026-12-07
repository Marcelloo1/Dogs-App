
import type { Dog } from '../types';

interface DogCardProps {
  dog: Dog;
}

function DogCard({ dog }: DogCardProps) {
  return (
    <article>
      <h2>{dog.name}</h2>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price} PLN</p>
    </article>
  );
}

export default DogCard;
