import prisma from "@/app/libs/prismadb";
import { postUserSelect } from "@/app/libs/selects";
import { NextResponse } from "next/server";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ postId: string }> }
) {
    try {
        const { postId } = await params;

        const post = await prisma.post.findUnique({
            where: { id: postId },
            include: {
                user: { select: postUserSelect },
                comments: { 
                    include: { user: { select: postUserSelect } },
                    orderBy: { createdAt: "desc" },
                 },
                _count: { select: { comments: true }},
            }
        });

        if(!post) {
            return NextResponse.json({ error: "Post not found"}, { status: 404 });
        }

        return NextResponse.json(post);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}