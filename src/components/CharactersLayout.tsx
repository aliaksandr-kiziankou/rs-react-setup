import { Outlet, useLoaderData } from 'react-router';
import { CharacterList } from './CharacterList.tsx';
import { charactersLoader } from './charactersLoader.ts';

export function CharactersLayout() {
  const data = useLoaderData<typeof charactersLoader>();

  return (
    <>
      <h2>Characters Layout</h2>
      <CharacterList page={data.page} search={data.search} characters={data.characters} />
      <Outlet />
    </>
  );
}
