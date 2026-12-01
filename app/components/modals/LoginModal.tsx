'use client'

import { useLoginModal } from "@/app/hooks/useLoginModal";
import { useRegisterModal } from "@/app/hooks/useRegisterModal";
import { useCallback, useState } from "react";
import { Input } from "../Input";
import { Modal } from "../Modal";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";
import { useCurrentUser } from "@/app/hooks/useCurrentUser";

export const LoginModal = () => {
    const loginModal = useLoginModal();
    const registerModal = useRegisterModal();
    const { mutate } = useCurrentUser();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const onToggle = useCallback(() => {
        if(isLoading) {
            return;
        }
        loginModal.onClose();
        registerModal.onOpen();
    }, [isLoading, registerModal, loginModal]);

    const onSubmit = useCallback(async () => {
        try {
            setIsLoading(true);
            
            const res = await signIn("credentials", { email, password, redirect: false });

            if(res?.error) {
                toast.error("Invalid email or password");
                return;
            }

            toast.success("Logged in");
            await mutate();

            loginModal.onClose();
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    }, [email, password, loginModal, mutate]);

    const bodyContent = (
        <div className="flex flex-col gap-4">
            <Input
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                disabled={isLoading}
            />
            <Input 
                placeholder="Password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                disabled={isLoading}
            />
        </div>
    );

    const footerContent = (
        <div className="text-neutral-400 text-center mt-4">
            <p>
                First time using Glitter?{" "}
                <span
                    onClick={onToggle}
                    className="text-white cursor-pointer hover:underline"
                >
                    Create an account
                </span>
            </p>
        </div>
    );

    return(
        <Modal
            disabled={isLoading}
            isOpen={loginModal.isOpen}
            title="Login"
            actionLabel="Sign in"
            onClose={loginModal.onClose}
            onSubmit={onSubmit}
            body={bodyContent}
            footer={footerContent}
        />
    );
}