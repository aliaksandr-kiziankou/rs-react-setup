import { createBrowserRouter, redirect } from 'react-router';
import { Root } from './components/Root.tsx';
import { CharactersLayout } from './components/CharactersLayout.tsx';
import { CharacterDetails } from './components/CharacterDetails.tsx';
import { charactersLoader, characterLoader } from './components/charactersLoader.ts';
import { About } from './components/AboutPage.tsx';
import { NotFound } from './components/NotFound.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      {
        index: true,
        loader: () => redirect('/characters?page=1'),
      },
      {
        path: 'characters',
        element: <CharactersLayout />,
        loader: charactersLoader,
        children: [
          {
            path: ':characterId',
            element: <CharacterDetails />,
            loader: characterLoader,
          },
        ],
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
