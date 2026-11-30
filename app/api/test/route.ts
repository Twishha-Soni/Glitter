import prisma from "../../libs/prismadb";
import { NextResponse } from "next/server";


export async function GET() {
    const count = await prisma.user.count();
    return NextResponse.json({ count });
}