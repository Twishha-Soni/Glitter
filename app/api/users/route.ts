import prisma from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            orderBy: { createdAt: "desc" },
            take: 20,
            select: { id: true, name: true, username: true },
        });

        return NextResponse.json(users);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong "}, { status: 400 });
    }
}