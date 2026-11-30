import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

import prisma from "../../libs/prismadb";

export async function POST(request: Request) {
    try {
        const { name, username, email, password } = await request.json();

        if(!name || !username || !email || !password) {
            return NextResponse.json({
                error: "Missing fields"
            }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        
        const user = await prisma.user.create({
            data: { name, username, email, hashedPassword },
            select: { id: true, name: true, username: true, email: true}
        });

        return NextResponse.json(user, { status: 201 });
    } catch(error) {
        console.log(error);

        if((error as { code?: string }).code === "P2002") {
            return NextResponse.json(
                { error: "Email or username already taken" },
                { status: 409 }
            );
        }
        
        return NextResponse.json({ error: "Something went wrong "}, { status: 400 });
    }
}