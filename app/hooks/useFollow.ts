import { useCallback, useMemo } from "react";
import { useCurrentUser } from "./useCurrentUser";
import { useLoginModal } from "./useLoginModal";
import { useSWRConfig } from "swr";
import toast from "react-hot-toast";

export const useFollow = (userId: string) => {
    const { data: currentUser, mutate: mutateCurrentUser } = useCurrentUser();
    const loginModal = useLoginModal();
    const { mutate } = useSWRConfig();

    const isFollowing = useMemo(() => {
        return !!currentUser?.followingIds?.includes(userId);
    }, [currentUser?.followingIds, userId]);

    const toggleFollow = useCallback(async () => {
        if(!currentUser) {
            return loginModal.onOpen();
        }

        try {
            const res = await fetch("/api/follow", {
                method: isFollowing ? "DELETE" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId }),
            });

            if(!res.ok) {
                const data = await res.json().catch(() => null);
                toast.error(data?.error ?? "Something went wrong");
                return;
            }

            await Promise.all([
                mutateCurrentUser(),
                mutate((key) => typeof key === "string" && key.startsWith("/api/users"))
            ]);

            toast.success(isFollowing ? "Unfollowed" : "Followed");
        } catch(error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    }, [loginModal, currentUser, isFollowing, userId, mutate, mutateCurrentUser]);

    return { isFollowing, toggleFollow };
}