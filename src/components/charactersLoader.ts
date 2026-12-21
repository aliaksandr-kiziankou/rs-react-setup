import type { LoaderFunctionArgs } from 'react-router';
import { redirect } from 'react-router';
import { getCharacters } from '../api/charactersApi';

export async function charactersLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get('page');
  const parsedPage = Number(rawPage);

  const page = parsedPage > 0 && Number.isInteger(parsedPage) ? parsedPage : 1;

  if (rawPage !== String(page)) {
    url.searchParams.set('page', String(page));
    return redirect(url.pathname + url.search);
  }

  const search = url.searchParams.get('search');

  const characters = await getCharacters({ page, search });

  if (characters === null && page > 1) {
    const firstPageCharacters = await getCharacters({ page: 1, search });

    if (firstPageCharacters !== null) {
      url.searchParams.set('page', '1');
      return redirect(url.pathname + url.search);
    }
  }

  return { page, search, characters };
}
