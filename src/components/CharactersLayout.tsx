import { Outlet, useLoaderData, useNavigation, useLocation } from 'react-router';
import { CharacterList } from './CharacterList.tsx';
import { charactersLoader } from './charactersLoader.ts';

export function CharactersLayout() {
  const data = useLoaderData<typeof charactersLoader>();
  const navigation = useNavigation();
  const location = useLocation();
  const isLoading =
    navigation.state === 'loading' &&
    navigation.location?.pathname !== location.pathname &&
    /^\/characters\/\d+$/u.test(navigation.location?.pathname ?? '');

  return (
    <main className="page-content">
      <div className="characters-layout">
        <CharacterList page={data.page} search={data.search} characters={data.characters} />
        {isLoading ? (
          <output className="loader-container" aria-label="Loading character">
            <div className="loader" />
            <p>Loading character...</p>
          </output>
        ) : (
          <Outlet />
        )}
      </div>
    </main>
  );
}
