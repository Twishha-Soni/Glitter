import prisma from "@/app/libs/prismadb";
import { NextResponse } from "next/server";
import { auth } from "@/app/auth";
import { notify } from "@/app/libs/notify";

async function updateFollow(request: Request, shouldFollow: boolean) {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 400 });
        }

        const currentUserId = session.user.id;
        const { userId: targetUserId } = await request.json();

        if(typeof targetUserId !== "string" || !targetUserId) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        if(targetUserId === currentUserId) {
            return NextResponse.json({ error: "You can't follow yourself" }, { status: 400 });
        }

        const target = await prisma.user.findUnique({
            where: { id: targetUserId },
            select: { id: true },
        });

        const me = await prisma.user.findUnique({
            where: { id: currentUserId },
            select: { followingIds: true }
        });

        if(!target || !me) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const alreadyFollowing = me.followingIds.includes(targetUserId);

        if(shouldFollow === alreadyFollowing) {
            return NextResponse.json({ followingIds: me.followingIds });
        }

        const updatedUser = await prisma.user.update({
            where: { id: currentUserId },
            data: {
                followingIds: shouldFollow
                    ? { push: targetUserId }
                    : { set: me.followingIds.filter((id) => id !== targetUserId) }
            },
            select: { id: true, followingIds: true },
        });

        if(shouldFollow) {
            await notify(targetUserId, currentUserId, "followed you")
        }

        return NextResponse.json(updatedUser);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}

export const POST = (request: Request) => updateFollow(request, true);
export const DELETE = (request: Request) => updateFollow(request, false);