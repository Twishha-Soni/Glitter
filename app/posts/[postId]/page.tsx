'use client'

import { Form } from "@/app/components/Form";
import { Header } from "@/app/components/Header";
import { CommentFeed } from "@/app/components/posts/CommentFeed";
import { PostItem } from "@/app/components/posts/PostItem";
import { usePost } from "@/app/hooks/usePost";
import { useParams } from "next/navigation";
import { Suspense } from "react"

const PostView = () => {

    const { postId } = useParams<{ postId: string }>();
    const { data: fetchedPost, isLoading, error } = usePost(postId);

    if(error) {
        return <p className="text-neutral-600 text-center p-6 text-xl">Post not found</p>;
    }

    if(isLoading || !fetchedPost) {
        return (
            <div className="flex justify-center items-center h-full">
                <div className="h-20 w-20 animate-spin rounded-full border-4 border-sky-300 border-t-transparent" />
            </div>
        );
    }

    return (
        <>
            <Header label="Tweet" showBackArrow />
            <PostItem data={fetchedPost} />
            <Form postId={postId} isComment placeholder="Post your comment" />
            <CommentFeed comments={fetchedPost.comments} />
        </>
    );
}

export default function PostPage() {
    return (
        <Suspense
            fallback={<div>Loading user...</div>}
        >
            <PostView />
        </Suspense>
    );
}