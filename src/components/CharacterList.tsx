import type { CharactersResponse } from '../components/types/characters';
import { useSearchParams } from 'react-router';
import type { ChangeEvent } from 'react';

export function CharacterList({
  page,
  search,
  characters,
}: {
  page: number;
  search: string | null;
  characters: CharactersResponse | null;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextParams = new URLSearchParams(searchParams);

    if (event.target.value) {
      nextParams.set('search', event.target.value);
    } else {
      nextParams.delete('search');
    }

    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  return (
    <>
      <h2>Characters List</h2>
      <input
        type="text"
        value={search ?? ''}
        onChange={handleSearchChange}
        placeholder="Search characters..."
      />
      {characters === null ? (
        <p>Characters not found</p>
      ) : (
        characters.results.map((character) => (
          <span key={character.id}>
            {character.id}
            <strong>{character.name}</strong>
            <img src={character.image} alt={character.name} />
          </span>
        ))
      )}
      <p>Page: {page}</p>
      <p>Search: {search}</p>
    </>
  );
}
