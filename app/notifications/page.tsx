//It’s a Server Component, which is what lets it run the check before sending anything:
export const instant = false;

import { redirect } from "next/navigation";
import { Header } from "../components/Header";
import { NotificationsFeed } from "../components/NotificationsFeed";
import { auth } from "../auth";

export default async function NotificationsPage() {
    const session = await auth();

    if(!session?.user?.id) {
        redirect("/");
    }

    return (
        <>
            <Header label="Notifications" showBackArrow />
            <NotificationsFeed />
        </>
    );
}