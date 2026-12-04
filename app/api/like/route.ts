import { auth } from "@/app/auth";
import { notify } from "@/app/libs/notify";
import prisma from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

async function updateLike(request: Request, shouldLike: boolean) {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

        const userId = session.user.id;
        const { postId } = await request.json();

        if(typeof postId !== "string" || !postId) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        const post = await prisma.post.findUnique({
            where: { id: postId },
            select: { userId: true, likedIds: true },
        });

        if(!post) {
            return NextResponse.json({ error: "Post not found" }, { status: 404 });
        }

        const alreadyLiked = post.likedIds.includes(userId);

        if(shouldLike === alreadyLiked) {
            return NextResponse.json({ likedIds: post.likedIds });
        }

        
        const updatedPost = await prisma.post.update({
            where: { id: postId },
            data: {
                likedIds: shouldLike 
                    ? { push: userId }
                    : { set: post.likedIds.filter((id) => id != userId) }
            },
            select: { id: true, likedIds: true },
        });
        
        if(shouldLike) {
            await notify(post.userId, userId, "liked your tweet");
        }
        
        return NextResponse.json(updatedPost);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}

export const POST = (request: Request) => updateLike(request, true)
export const DELETE = (request: Request) => updateLike(request, false);