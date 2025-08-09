import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// Base_URL  - localhost:3000/api/blogs/:blog_id

const prisma = new PrismaClient();


// 1. GET - localhost:3000/api/blogs

export async function GET(req,{params}) {
  //Data from frontend
  const blog_id = params.blog_id;
//   const body = await req.json();


  //DB logic
    const blogData = await prisma.blog.findUnique({
        where: {
            blog_id: blog_id,
        },
    });
    console.log(blogData);


  //Data to Backend
    return NextResponse.json({
    data: blogData,
});
}


// 2. PUT - localhost:3000/api/blogs

export async function PUT (req,{params}){
    //Data from frontend
    const blog_id = params.blog_id;
    const body = await req.json();



  //DB logic
    const blog = await prisma.blog.update({
    where:{
        blog_id: blog_id,
    },
    data: {
        blog_id: body.blog_id,
        blog_title: body.blog_title,
        blog_author: body.blog_author,
    },
});

  //Data to Backend
    return NextResponse.json({
    data: blog,
})
}

// 3. DELETE - localhost:3000/api/blogs

export async function DELETE (req,{params}){
    //Data from frontend
    const blog_id = params.blog_id;
    // const body = await req.json();



  //DB logic
    await prisma.blog.delete({
    where:{
        blog_id: blog_id,
    },
});

  //Data to Backend
    return NextResponse.json({
        data: "blog deleted",
    });
}
