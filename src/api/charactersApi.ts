import type { CharactersResponse, Character } from '../components/types/characters';

export async function getCharacters({
  page,
  search,
}: {
  page: number;
  search: string | null;
}): Promise<CharactersResponse | null> {
  const url = new URL('https://rickandmortyapi.com/api/character');
  url.searchParams.set('page', String(page));

  if (search) {
    url.searchParams.set('name', search);
  }

  const response = await fetch(url);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}`);
  }

  const data: CharactersResponse = await response.json();

  return data;
}

export async function getCharacter(characterId: string): Promise<Character | null> {
  const url = new URL(`https://rickandmortyapi.com/api/character/${characterId}`);

  const response = await fetch(url);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}`);
  }

  const data: Character = await response.json();

  return data;
}
