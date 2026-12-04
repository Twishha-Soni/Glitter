import prisma from "@/app/libs/prismadb";

export async function notify(recipientId: string, actorId: string, message: string) {
    if(recipientId === actorId) {
        return;
    }

    try {
        const actor = await prisma.user.findUnique({
            where: { id: actorId },
            select: { name: true },
        });

        await prisma.$transaction([
            prisma.notification.create({
                data: { userId: recipientId, body: `${actor?.name ?? "Someone"}  ${message}`}
            }),
            prisma.user.update({
                where: { id: recipientId },
                data: { hasNotification: true }
            })
        ]);
    } catch(error) {
        console.log("notify failed", error);
    }
}