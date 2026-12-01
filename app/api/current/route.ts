import { auth } from "@/app/auth";
import { NextResponse } from "next/server";
import prisma from "@/app/libs/prismadb";

export async function GET() {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json(null);
        }

        const currentUser = await prisma.user.findUnique({
            where: { id: session.user.id },
            omit: { hashedPassword: true }
        });

        return NextResponse.json(currentUser);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong "}, { status: 400 });
    }
}