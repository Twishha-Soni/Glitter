'use client'

import { useEffect } from "react";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useNotifications } from "../hooks/useNotifications";
import { TbMessageChatbotFilled } from "react-icons/tb";

export const NotificationsFeed = () => {
    const { data: currentUser, mutate: mutateCurrentUser } = useCurrentUser();
    const {
        data: notifications = [],
        isLoading,
        mutate: mutateNotifications,
    } = useNotifications();

    useEffect(() => {
        if(!currentUser?.hasNotification) {
            return;
        }

        fetch("/api/notifications", { method: "PATCH" })
            .then(() => Promise.all([mutateCurrentUser(), mutateNotifications()]))
            .catch((error) => console.log(error));
    }, [currentUser.hasNotification, mutateCurrentUser, mutateNotifications])

    if(!isLoading && notifications.length === 0) {
        return <div className="text-neutral-600 text-center p-6 text-xl">No Notifications</div>
    }

    return (
        <div className="flex flex-col">
            {notifications.map((notification) => (
                <div
                    key={notification.id}
                    className="flex flex-row items-center p-6 gap-4 border-b-[1px] border-neutral-800"
                >
                    <TbMessageChatbotFilled size={32} color="#00a6f4" />
                    <p className="text-white">{notification.body}</p>
                </div>
            ))}
        </div>
    );
}