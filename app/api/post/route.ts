import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Create Post
export async function POST(req: Request) {
  try {
    const { title, content, authorId } = await req.json();

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId,
      },
    });

    return NextResponse.json(
      {
        message: "Post created successfully",
        post,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}

// Get All Posts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: {
      author: true,
      likes: true,
      comments: {
       include: {
      user: true,
    },
  },
},
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(posts);
  } catch (error: any) {
    return NextResponse.json(
      {
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}