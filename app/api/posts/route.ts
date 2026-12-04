import { postUserSelect } from "@/app/libs/selects";
import prisma from "@/app/libs/prismadb";
import { NextResponse } from "next/server";
import { auth } from "@/app/auth";
import { MAX_POST_LENGTH } from "@/app/libs/limits";

export async function GET(request: Request) {
    try {
        const userId = new URL(request.url).searchParams.get("userId");

        const posts = await prisma.post.findMany({
            where: userId ? {userId} : undefined,
            include: {
                user: { select: postUserSelect },
                _count: { select: { comments: true }},
            },
            orderBy: { createdAt: "desc" },
            take: 50
        });

        return NextResponse.json(posts);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Somthing went wrong" }, { status: 400 });
    }
}

export async function POST(request: Request) {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

        const { body } = await request.json();

        if(typeof body !== "string" || !body.trim() || body.length > MAX_POST_LENGTH) {
            return NextResponse.json(
                { error: `Post must be 1-${MAX_POST_LENGTH} characters` },
                { status: 400 },
            );
        }

        const post = await prisma.post.create({
            data: { body: body.trim(), userId: session.user.id},
        });

        return NextResponse.json(post, { status: 201 });
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrrong" }, { status: 400 });
    }
}