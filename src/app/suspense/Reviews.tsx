// app/movies/Reviews.tsx
async function getReviews() {
  await new Promise((resolve) => setTimeout(resolve, 3000)); // simulate longer delay
  return ["Great movie!", "Mind-blowing!", "Too complex for me 😅"];
}

export default async function Reviews() {
  const reviews = await getReviews();

  return (
    <ul className="list-disc pl-4 mt-4">
      {reviews.map((review, i) => (
        <li key={i}>{review}</li>
      ))}
    </ul>
  );
}
