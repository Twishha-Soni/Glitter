'use client'

import { Header } from "@/app/components/Header";
import { PostFeed } from "@/app/components/posts/PostFeed";
import { UserBio } from "@/app/components/users/UserBio";
import { UserHero } from "@/app/components/users/UserHero";
import { useUser } from "@/app/hooks/useUser";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const UserView = () => {
    const { userId } = useParams<{ userId: string }>();
    const { data: fetchedUser, isLoading, error } = useUser(userId);

    if(error) {
        return <p className="text-neutral-600 text-center p-6 text-xl">User not found</p>
    }

    if(isLoading || !fetchedUser) {
        return (
            <div className="flex justify-center items-center h-full">
                <div className="h-20 w-20 animate-spin rounded-full border-4 border-sky-300 border-t-transparent" />
            </div>
        );
    }

    return (
        <>
            <Header showBackArrow label={fetchedUser.name} />
            <UserHero userId={userId}/>
            <UserBio userId={userId}/>
            <PostFeed userId={userId} />
        </>
    );
}

export default function UserPage() {
    return (
        <Suspense fallback={<div>Loading user...</div>}>
            <UserView />
        </Suspense>
    );
}