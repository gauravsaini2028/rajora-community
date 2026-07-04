import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Add Comment
export async function POST(req: Request) {
  try {
    const { content, userId, postId } = await req.json();

    const comment = await prisma.comment.create({
      data: {
        content,
        userId,
        postId,
      },
    });

    return NextResponse.json({
      message: "Comment added successfully",
      comment,
    });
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

// Get Comments
export async function GET() {
  try {
    const comments = await prisma.comment.findMany({
      include: {
        user: true,
        post: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(comments);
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