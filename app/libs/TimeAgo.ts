'use client'

import { useMemo } from "react";
import { Comment, Post } from "./selects";
import { formatDistanceToNowStrict } from "date-fns";

export const TimeAgo = (data: Post | Comment) => {

    const createdAt = useMemo(() => {
        if(!data?.createdAt) return null;

        return formatDistanceToNowStrict(new Date(data.createdAt));
    }, [data.createdAt]);

    return { createdAt };
}