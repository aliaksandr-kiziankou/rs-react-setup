import type { CharactersResponse } from '../components/types/characters';

export function CharacterList({
  page,
  search,
  characters,
}: {
  page: number;
  search: string | null;
  characters: CharactersResponse | null;
}) {
  return (
    <>
      <h2>Characters List</h2>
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
