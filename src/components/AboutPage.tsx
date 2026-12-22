export function About() {
  return (
    <main className="page-content">
      <h1>About</h1>

      <h2>Character Catalog</h2>
      <p>
        Welcome to the Character Catalog! This application allows you to explore characters from the
        Rick and Morty universe.
      </p>

      <h2>Features</h2>
      <ul>
        <li>Browse a catalog of characters.</li>
        <li>Search for characters by name.</li>
        <li>Navigate through paginated results.</li>
        <li>View detailed information about individual characters.</li>
      </ul>

      <h2>Data Source</h2>
      <p>
        Character information is provided by the{' '}
        <a href="https://rickandmortyapi.com/" target="_blank" rel="noopener noreferrer">
          Rick and Morty API
        </a>
        .
      </p>

      <h2>Technologies</h2>
      <p>React, TypeScript, React Router, Vite.</p>

      <h2>Author</h2>
      <p>
        Aliaksandr Kiziankou —{' '}
        <a href="https://github.com/aliaksandr-kiziankou" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>

      <h2>Course</h2>
      <p>
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          RS School — ReactJS Course
        </a>
      </p>
    </main>
  );
}
