"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface Book {
  id: string;
  title: string;
  date: string;
  checked: boolean;
}

function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const router = useRouter();

  // On initial mount send the request for all books to the same name api endpoint.
  useEffect(() => {
    const getBooks = async () => {
      const response = await fetch("/api/books");
      const data = await response.json();
      setBooks(data);
    };
    getBooks();
  }, []);

  // It toggle the check box
  function handleCheck(index: number) {
    const updatedBooks = [...books];
    updatedBooks[index].checked = !updatedBooks[index].checked;
    setBooks(updatedBooks);
  }

  // Handle delete request.
  async function handleDelete(book: Book) {
    // Delete
    try {
      const response = await fetch(`/api/delete-book/${book.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      console.log(data);
      if (response.ok) {
        alert("Book deleted successfully");
        setBooks(books.filter((b: Book) => b.id !== data.id));
        window.location.reload();
      }
    } catch (e) {
      console.log(e);
    }
  }

  // Handle edit request.
  function handleEdit(book: Book) {
    // Update
    router.push(`/books/edit?id=${book.id}`);
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-16 p-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">📚 Books List</h1>
      {books.length === 0 ? (
        <p className="text-center text-lg text-gray-500">No books to show.</p>
      ) : (
        <ul className="space-y-4">
          {books.map((book, index) => (
            <li key={book.id} className="flex items-center justify-between bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
              <div className="flex items-center gap-4">
                <input type="checkbox" checked={book.checked} onChange={() => handleCheck(index)} className="w-5 h-5 accent-indigo-600" />
                <div className="text-left">
                  <p className="text-xl font-semibold text-gray-800">{book.title}</p>
                  <p className="text-sm text-gray-500">Published: {book.date}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  disabled={!book.checked}
                  onClick={() => handleEdit(book)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                    book.checked ? "cursor-pointer bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Edit
                </button>
                <button
                  disabled={!book.checked}
                  onClick={() => handleDelete(book)}
                  className={` px-3 py-1 rounded-lg text-sm font-medium transition ${
                    book.checked ? "cursor-pointer bg-red-500 text-white hover:bg-red-600" : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => router.push("/create-post")}
          className="px-6 py-3 bg-indigo-600 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 transition cursor-pointer "
        >
          ➕ Create New Book
        </button>
      </div>
    </div>
  );
}

export default Books;
