'use client' 

import { usePosts } from "@/app/hooks/usePosts";
import { PostItem } from "./PostItem";

interface PostFeedProps {
    userId?: string;
}

export const PostFeed: React.FC<PostFeedProps> = ({ userId }) => {
    const { data: posts = [], isLoading } = usePosts(userId);

    if(!isLoading && posts.length === 0) {
        return <p className="text-neutral-600 text-center p-6 text-xl">No tweets yet</p>;
    }

    return (
        <>  
            {posts.map((post) => (
                <PostItem key={post.id} data={post} />
            ))}
        </>
    );
}