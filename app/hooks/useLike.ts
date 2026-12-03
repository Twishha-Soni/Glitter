import { useSWRConfig } from "swr";
import { useCurrentUser } from "./useCurrentUser"
import { useLoginModal } from "./useLoginModal";
import { useCallback, useMemo } from "react";
import toast from "react-hot-toast";

export const useLike = (postId: string, likedIds?: string[]) => {
    const { data: currentUser } = useCurrentUser();
    const loginModal = useLoginModal();
    const { mutate } = useSWRConfig();

    const hasLiked = useMemo(() => {
        return !!currentUser &&  !!likedIds?.includes(currentUser.id);
    }, [currentUser, likedIds]);

    const toggleLike = useCallback(async () => {
        if(!currentUser) {
            return loginModal.onOpen();
        }

        try {
            const res = await fetch("/api/like", {
                method: hasLiked ? "DELETE" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ postId })
            });

            if(!res.ok) {
                throw new Error("Request Failed");
            }

            await mutate((key) => typeof key === "string" && key.startsWith("/api/posts"));
        } catch(error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    }, [currentUser, loginModal, hasLiked, postId, mutate]);

    return { hasLiked, toggleLike };
}