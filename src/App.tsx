import { useState } from 'react';
import { useEffect } from 'react';

type Units = 'metric' | 'imperial';

type SearchRequest = {
  city: string;
  units: Units;
};

type GeocodingResult = {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
};

type SearchResults = {
  results?: GeocodingResult[];
};

async function getCities(c: string): Promise<GeocodingResult[]> {
  const trimmedCity = c.trim();

  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.searchParams.set('name', trimmedCity);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: SearchResults = await response.json();

  const results = data.results ?? [];
  return results;
}

export function App() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);
  const [locations, setLocations] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); //выключаем перезагрузку страницы

    const trimmedCity = city.trim();

    if (!trimmedCity) {
      return;
    }

    setSearchRequest({ city: trimmedCity, units });
  }

  useEffect(() => {
    if (!searchRequest) return;

    const request = searchRequest;

    let ignore = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      setLocations([]);

      try {
        const citiesList = await getCities(request.city);

        if (!ignore) {
          if (citiesList.length === 0) {
            setError('City not found');
            setLocations([]);
          } else {
            setLocations(citiesList);
          }
        }
      } catch {
        if (!ignore) {
          setError('Connection Error');
          setLocations([]);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [searchRequest]);

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <p>
        Open <code>TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>CLAUDE.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="city">City Name</label>
        <input id="city" value={city} onChange={(event) => setCity(event.target.value)} />
        <label htmlFor="units">Measurement System</label>
        <select
          id="units"
          name="units"
          value={units}
          onChange={(event) => setUnits(event.target.value as Units)}
        >
          <option value="metric">Metric</option>
          <option value="imperial">Imperial</option>
        </select>
        <button type="submit">Search</button>
      </form>
      {isLoading && <p>Loading...</p>}

      {error && <p role="alert">{error}</p>}

      {locations.length > 0 && (
        <ul>
          {locations.map((location) => (
            <li key={location.id}>
              <strong>{location.name}</strong>
              {location.admin1 && `, ${location.admin1}`}
              {location.country && `, ${location.country}`}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
