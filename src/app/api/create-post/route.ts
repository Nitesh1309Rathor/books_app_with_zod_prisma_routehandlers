import { db } from "@/utils/db";
import { NextResponse } from "next/server";

// Here we are doing db create request using POST request.
export async function POST(req: Request) {
  const body = await req.json();
  const { title, date } = body;
  console.log(body);

  const post = await db.book.create({
    data: {
      title,
      date,
    },
  });

  // Sending the response back to route page.
  return NextResponse.json(post, { status: 201 });
}
