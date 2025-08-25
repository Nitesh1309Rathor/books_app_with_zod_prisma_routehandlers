"use client";

import { formSchema, formSchemaType } from "@/zodSchema/formSchema";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

function CreatePost() {
  const router = useRouter();

  // React Hook Form function and variables.
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<formSchemaType>();

  async function handleCreateBook(data: formSchemaType) {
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

    // Making the put(add book) request to the api endpoint same as the route.
    // It takes the data(title,date).
    const response = await fetch("/api/create-post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // If book is added then go to all books page.
    if (response.ok) {
      reset();
      router.push("/books");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6 space-y-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create New Book</h1>

        <form onSubmit={handleSubmit(handleCreateBook)} className="space-y-4">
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

          <div>
            <label className="block text-sm font-medium text-gray-700">Book Publication Date</label>
            <input
              {...register("date")}
              type="date"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="YYYY-MM-DD"
            />
            {errors.date && <p className="text-red-500 text-sm">{errors.date.message as string}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg shadow 
                       hover:bg-indigo-700 transition-colors"
          >
            {isSubmitting ? "Adding Book..." : "Add Book"}
          </button>
        </form>
      </div>

      <button
        onClick={() => router.push("/books")}
        className="px-6 py-3 bg-green-600 text-white text-lg font-semibold rounded-xl shadow-md 
                   hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 
                   focus:ring-offset-1 transition"
      >
        📚 Books List
      </button>
    </div>
  );
}

export default CreatePost;
