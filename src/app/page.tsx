import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <section className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">📚 Book App</h1>

        <div className="flex flex-col gap-4">
          <Link href="/create-post" className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium shadow-md">
            ➕ Create New Book
          </Link>
          <Link href="/books" className="cursor-pointer bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium shadow-md">
            📖 Books List
          </Link>
        </div>
      </section>
    </div>
  );
}
