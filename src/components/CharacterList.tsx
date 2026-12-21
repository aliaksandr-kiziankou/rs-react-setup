export function CharacterList({ page, search }: { page: number; search: string | null }) {
  return (
    <>
      <h2>Characters List</h2>
      <p>Page: {page}</p>
      <p>Search: {search}</p>
    </>
  );
}
