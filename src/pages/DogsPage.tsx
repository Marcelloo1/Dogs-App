
import dogsData from '../data/dogs.json';
import DogCard from '../components/DogCard';
import type { Dog } from '../types';

const dogs: Dog[] = dogsData;

function DogsPage() {
  return (
    <main>
      <h1>Nasze psy</h1>

      {dogs.map((dog) => (
        <DogCard key={dog.id} dog={dog} />
      ))}
    </main>
  );
}

export default DogsPage;
