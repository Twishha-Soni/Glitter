import { auth } from "@/app/auth";
import prisma from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

        const notifications = await prisma.notification.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: "desc" },
            take: 50,
        });

        return NextResponse.json(notifications);
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}

// ONCE YOU SEEN THE NOTIFICATIONS - CLEAR THEM
export async function PATCH() {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

        await prisma.user.update({
            where: { id: session.user.id },
            data: { hasNotification: false },
        });

        return NextResponse.json({ ok: true });
    } catch(error) {
        console.log(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}