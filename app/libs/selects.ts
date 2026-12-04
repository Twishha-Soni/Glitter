export interface User {
    id: string;
    name: string;
    username: string,
}

export const postUserSelect = {
    id: true,
    name: true,
    username: true,
} as const;

interface PostCommentCount {
    comments: number;
}

export interface Post {
    id: string;
    user: User;
    createdAt: Date;
    _count: PostCommentCount;
    likedIds: string[]
    body: string;
    comments: Comment
}

export interface Comment {
    id: string;
    user: User;
    createdAt: Date;
    body: string;
}

export interface Notification {
    id: string,
    body: string,
    createdAt: Date,
}