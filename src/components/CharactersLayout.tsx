import { Outlet } from 'react-router';
import { CharacterList } from './CharacterList.tsx';

export function CharactersLayout() {
  return (
    <>
      <h2>Characters Layout</h2>
      <CharacterList />
      <Outlet />
    </>
  );
}
