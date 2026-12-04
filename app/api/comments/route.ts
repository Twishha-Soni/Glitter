import { auth } from "@/app/auth";
import { MAX_POST_LENGTH } from "@/app/libs/limits";
import { NextResponse } from "next/server";

import prisma from "@/app/libs/prismadb";
import { notify } from "@/app/libs/notify";

export async function POST(request: Request) {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

        const { body, postId } = await request.json();

        if(typeof postId !== "string" || !postId) {
            return NextResponse.json({ error: "Invalid Post ID" }, { status: 400 });
        }

        if(typeof body !== "string" || !body.trimEnd() || body.length > MAX_POST_LENGTH) {
            return NextResponse.json(
                { error: `Comment must be 1-${MAX_POST_LENGTH} characters` },
                { status: 400 }
            );
        }

        const post = await prisma.post.findUnique({
            where: { id: postId },
            select: { id: true, userId: true }
        });

        if(!post) {
            return NextResponse.json({ error: "Post not found" }, { status: 404 });
        }

        const comment = await prisma.comment.create({
            data: { body: body.trim(), userId: session.user.id, postId: postId }
        });

        await notify(post.userId, session.user.id, "replied to your tweet");

        return NextResponse.json(comment, { status: 201 });
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}