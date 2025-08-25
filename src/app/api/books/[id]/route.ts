import { db } from "@/utils/db";
import { NextResponse } from "next/server";

// making the db findUnique request in GET method.
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const book = await db.book.findUnique({
    where: {
      id: id,
    },
  });

  // Sending the perticular book of the id.
  return NextResponse.json(book, { status: 201 });
}

// making the db update request in Patch method.
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const { title, date } = await req.json();
  const book = await db.book.update({
    where: {
      id: id,
    },
    data: {
      title,
      date,
    },
  });

  // Sending the perticular book of the id.
  return NextResponse.json(book, { status: 201 });
}
