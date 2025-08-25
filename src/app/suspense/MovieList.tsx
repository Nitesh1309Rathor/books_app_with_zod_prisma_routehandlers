// app/movies/MovieList.tsx
async function getMovies() {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // simulate delay
  return ["Inception", "Interstellar", "Tenet"];
}

export default async function MovieList() {
  const movies = await getMovies();

  return (
    <ul className="list-disc pl-4">
      {movies.map((movie) => (
        <li key={movie}>{movie}</li>
      ))}
    </ul>
  );
}
