import { db } from "@/utils/db";
import { NextResponse } from "next/server";

// Making the delete db request and sending the deleted book
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const book = await db.book.delete({
      where: { id },
    });
    return NextResponse.json(book, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }
}
