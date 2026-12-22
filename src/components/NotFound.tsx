import { Link } from 'react-router';

export function NotFound() {
  return (
    <main className="not-found">
      <span className="not-found-code">404</span>
      <h1>Page Not Found</h1>
      <p>The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link className="not-found-link" to="/characters?page=1">
        Back to Character Catalog
      </Link>
    </main>
  );
}
