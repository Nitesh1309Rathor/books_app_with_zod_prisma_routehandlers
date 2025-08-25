import { db } from "@/utils/db";
import { NextResponse } from "next/server";

// making the db findMany request in GET method.
export async function GET(_req: Request) {
  const books = await db.book.findMany();

  // Sending the all books.
  return NextResponse.json(books, { status: 201 });
}
