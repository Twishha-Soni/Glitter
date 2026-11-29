import { client } from "../../libs/prismadb";
import { NextResponse } from "next/server";

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
    const count = await prisma.user.count();
    // const count = 4;
    return NextResponse.json({ count });
}