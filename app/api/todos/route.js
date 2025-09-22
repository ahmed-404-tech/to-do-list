import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";
import { NextResponse } from "next/server";

export async function POST(req) {
    await connectDB();
    const { title, tags } = await req.json();
    const todo = await Todo.create({ title, tags });
    return NextResponse.json(todo);
}

export async function GET() {
    await connectDB();
    const todos = await Todo.find({});
    return NextResponse.json(todos);
}