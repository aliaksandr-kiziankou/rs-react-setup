import { Link } from 'react-router';

export function Header() {
  return (
    <header>
      <Link to="/characters?page=1">Characters</Link>
      <Link to="/about">About</Link>
    </header>
  );
}
