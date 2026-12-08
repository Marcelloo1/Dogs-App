
import type { Dog } from '../types';
import { Link } from 'react-router';

interface DogCardProps {
  dog: Dog;
}

function DogCard({ dog }: DogCardProps) {
return (
  <Link to={`/dogs/${dog.id}`}>
    <article>
      <h2>{dog.name}</h2>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price} PLN</p>
    </article>
  </Link>
);
}

export default DogCard;
