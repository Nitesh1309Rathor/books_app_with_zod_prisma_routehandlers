// app/movies/page.tsx
import { Suspense } from "react";
import MovieList from "./MovieList";
import Reviews from "./Reviews";

export default async function MoviesPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Movies Page</h1>

      {/* Suspense for movies list */}
      <Suspense fallback={<p>Loading movie list...</p>}>
        <MovieList />
      </Suspense>

      {/* Suspense for reviews */}
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </div>
  );
}
