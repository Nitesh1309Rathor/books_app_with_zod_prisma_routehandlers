"use client";

import { formSchema, formSchemaType } from "@/zodSchema/formSchema";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface BookProp {
  title: string;
  date: string;
}

function Edit() {
  const [book, setBook] = useState<BookProp | undefined>(undefined);

  const router = useRouter();
  const searchParams = useSearchParams();
  const bookId = searchParams.get("id");

  // React Hook Form function and variables.
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<formSchemaType>();

  useEffect(() => {
    const getBook = async () => {
      const response = await fetch(`/api/books/${bookId}`);
      const data = await response.json();
      setBook(data);
      // Pre fill the data.
      reset({
        title: data.title,
        date: data.date,
      });
    };

    if (bookId) {
      getBook();
    }
  }, [bookId, reset]);

  // Handle edit request.
  async function handleEditBook(data: formSchemaType) {
    const result = formSchema.safeParse(data);
    console.log(result);
    if (!result.success) {
      result.error.issues.forEach((err) => {
        const field = err.path[0];
        if (typeof field === "string") {
          setError(field as keyof formSchemaType, {
            type: "manual",
            message: err.message,
          });
        }
      });
      return;
    }

    const response = await fetch(`/api/books/${bookId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      alert("Book updated successfully ✅");
      router.push("/books");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">✏️ Edit Book</h1>

        {book ? (
          <div className="mb-6 text-center text-gray-600">
            <p className="font-semibold">Current Info</p>
            <p className="text-lg">{book.title}</p>
            <p className="text-sm">{book.date}</p>
          </div>
        ) : (
          <p className="text-center text-gray-500">Loading...</p>
        )}

        <form onSubmit={handleSubmit(handleEditBook)} className="space-y-4">
          {/* Book Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Book Title</label>
            <input
              {...register("title")}
              type="text"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter book title"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message as string}</p>}
          </div>

          {/* Book Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Book Date</label>
            <input
              {...register("date")}
              type="date"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg shadow 
                       hover:bg-indigo-700 transition-colors"
          >
            {isSubmitting ? "Updating..." : "Update"}
          </button>
        </form>

        {/* Back to Books Button */}
        <div className="flex justify-center mt-6">
          <Link
            href="/books"
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg shadow 
                       hover:bg-gray-300 transition"
          >
            ← Back to Books
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Edit;
