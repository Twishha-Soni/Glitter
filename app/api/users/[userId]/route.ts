import prisma from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    try {
        const { userId } = await params;

        const existingUser = await prisma.user.findUnique({
            where: { id: userId },
            omit: { hashedPassword: true, email: true, emailVerified: true }
        });

        if(!existingUser) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const followersCount = await prisma.user.count({
            where: { followingIds: { has: userId }},
        });

        return NextResponse.json({ ...existingUser, followersCount });
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}