import { useLoaderData, Link, useSearchParams } from 'react-router';
import { characterLoader } from './charactersLoader';

export function CharacterDetails() {
  const data = useLoaderData<typeof characterLoader>();
  const [searchParams] = useSearchParams();

  return (
    <div className="character_details">
      <Link
        to={{
          pathname: '/characters',
          search: searchParams.toString(),
        }}
        className="close-details"
      >
        Close
      </Link>
      <img src={data.image} alt={data.name} />
      <div className="characterInfo">
        <h3>{data.name}</h3>
        <p>
          Status: <span>{data.status}</span>
        </p>
        <p>
          Species: <span>{data.species}</span>
        </p>
        <p>
          Gender: <span>{data.gender}</span>
        </p>
      </div>
    </div>
  );
}
