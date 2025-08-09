import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// Base_URL  - localhost:3000/api/blogs

const prisma = new PrismaClient();

// 1. GET - localhost:3000/api/blogs
export async function GET(req) {
  //Data from frontend

  //DB logic
    const blogData = await prisma.blog.findMany();

  //Data to Backend
    return NextResponse.json({
    data: blogData,
});
}


// 2. POST - localhost:3000/api/blogs
export async function POST(req) {
  //Data from frontend
const body = await req.json();
const { blog_id, blog_title, blog_author } = body;

  //DB logic
    const newBlog = await prisma.blog.create({
    data: {
        blog_id: blog_id,
        blog_title: blog_title,
        blog_author: blog_author,
    },
});

  //Data to Backend
return NextResponse.json(newBlog);
}

