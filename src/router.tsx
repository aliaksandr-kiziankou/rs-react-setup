import { createBrowserRouter, redirect } from 'react-router';
import { Root } from './components/Root.tsx';
import { CharactersLayout } from './components/CharactersLayout.tsx';
import { CharacterDetails } from './components/CharacterDetails.tsx';
import { About } from './pages/AboutPage.tsx';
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
        children: [
          {
            path: ':id',
            element: <CharacterDetails />,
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
