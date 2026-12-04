'use client'

import { Comment } from "@/app/libs/selects";
import { CommentItem } from "./CommentItem";

interface CommentFeedProps {
    comments?: Comment[]; 
}

export const CommentFeed: React.FC<CommentFeedProps> = ({ comments = [] }) => {
    return (
        <>
            {comments.map((comment) => (
                <CommentItem key={comment.id} data={comment} />
            ))}
        </>
    );
}