import type { CharactersResponse } from '../components/types/characters';
import { useSearchParams, Link } from 'react-router';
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

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  };

  return (
    <div className="characters-list">
      <input
        className="search-input"
        type="text"
        value={search ?? ''}
        onChange={handleSearchChange}
        placeholder="Search characters..."
      />
      <div className="pagination">
        <button
          className="btnPagination"
          onClick={() => handlePageChange(page - 1)}
          disabled={characters === null || characters.info.prev === null}
        >
          Prev
        </button>
        <p>Page: {page}</p>
        <button
          className="btnPagination"
          onClick={() => handlePageChange(page + 1)}
          disabled={characters === null || characters.info.next === null}
        >
          Next
        </button>
      </div>
      {characters === null ? (
        <p>Characters not found</p>
      ) : (
        <div className="character-grid">
          {characters.results.map((character) => (
            <Link
              to={{
                pathname: String(character.id),
                search: `${searchParams.toString()}`,
              }}
              key={character.id}
            >
              <article className="character-card">
                <img src={character.image} alt={character.name} />
                <div className="character-card-content">
                  <h3>{character.name}</h3>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
