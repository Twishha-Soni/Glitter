'use client'

import { useSWRConfig } from "swr";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useLoginModal } from "../hooks/useLoginModal";
import { useRegisterModal } from "../hooks/useRegisterModal";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { MAX_POST_LENGTH } from "../libs/limits";
import { TbMessageChatbotFilled } from "react-icons/tb";

interface FormProps {
    placeholder: string;
    isComment?: boolean;
    postId?: string;
}

export const Form: React.FC<FormProps> = ({ placeholder, isComment, postId }) => {
    const registerModal = useRegisterModal();
    const loginModal = useLoginModal();

    const { data: currentUser, isLoading: isUserLoading } = useCurrentUser();
    const { mutate }= useSWRConfig();

    const [body, setBody] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = useCallback(async () => {
        try {
            setIsLoading(true);

            const res = await fetch(isComment ? "/api/comments" : "/api/posts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(isComment ? { body, postId } : { body }),
            });

            if(!res.ok) {
                const data = await res.json().catch(() => null);
                toast.error(data?.error ?? "Something went wrong");
                return;
            }

            toast.success(isComment ? "Comment Posted" : "Tweet Posted");
            setBody("");
            await mutate((key) => typeof key === "string" && key.startsWith("/api/posts"));
        } catch(error) {
            console.log(error);
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    }, [body, mutate, isComment, postId]);

    if(isUserLoading) {
        return <div className="border-b-[1px] border-neutral-800 h-32" />;
    }

    return (
        <div className="border-b-[1px] border-neutral-800 px-5 py-2">
            {currentUser ? (
                <div className="flex flex-row gap-4">
                    <div>
                        <Avatar userId={currentUser.id} />
                    </div>
                    <div className="w-full">
                        <textarea 
                            disabled={isLoading}
                            onChange={(e) => setBody(e.target.value)}
                            value={body}
                            maxLength={MAX_POST_LENGTH}
                            className="
                                disabled:opacity-80
                                peer
                                resize-none
                                mt-3
                                w-full
                                bg-black
                                ring-0
                                outline-none
                                text-[20px]
                                placeholder:text-neutral-500
                                text-white
                            "
                            placeholder={placeholder}
                        />
                        <hr 
                            className="
                                opacity-0
                                peer-focus:opacity-100
                                h-[1px]
                                w-full
                                border-neutral-800
                                tansition
                            "
                        />
                        <div className="mt-4 flex flex-row justify-end">
                            <Button 
                                disabled={isLoading || !body.trim()}
                                onClick={onSubmit}
                                label={isComment ? "Comment" : "Post"}
                            />
                        </div>
                    </div>
                </div>
            ) : (
            <div className="py-8">
                <div className="flex flex-row gap-4 items-center justify-center">
                    <h1 className="text-white text-2xl text-center mb-4 font-bold ">
                        Welcome to Glitter
                    </h1>
                    <TbMessageChatbotFilled className="-translate-y-2" size={35} color="#00a6f4"/>
                </div>
                <div className="flex flex-row items-center justify-center gap-4">
                    <Button label="Login" onClick={loginModal.onOpen} />
                    <Button label="Register" onClick={registerModal.onOpen} secondary />
                </div>
            </div>
        )}
        </div>
    );
}