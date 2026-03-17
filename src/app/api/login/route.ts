import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  await connectDB();

  const { email, password } = await req.json();

  const user = await User.findOne({ email, password });

  if (!user) {
    return NextResponse.json({ error: "Invalid login" });
  }

  return NextResponse.json(user);
}