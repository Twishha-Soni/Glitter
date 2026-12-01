import { auth } from "@/app/auth";
import { NextResponse } from "next/server";

import prisma from "@/app/libs/prismadb";

export async function PATCH(request: Request) {
    try {
        const session = await auth();

        if(!session?.user?.id) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

        const { name, username, bio, profileImage, coverImage } = await request.json();

        if(typeof name != "string" || typeof username != "string" || !name || !username) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        const updatedUser = await prisma.user.update({
            where: { id: session.user.id },
            data: { name, username, bio, profileImage, coverImage },
            omit: { hashedPassword: true },
        });

        return NextResponse.json(updatedUser);
    } catch(error) {
        console.log(error);

        if((error as { code?: string }).code === "P2002") {
            return NextResponse.json({ error: "Username already taken" }, { status: 409});
        }

        return NextResponse.json({ error: "Something went wrong" }, { status: 400 });
    }
}