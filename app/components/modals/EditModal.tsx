'use client'

import { useCurrentUser } from "@/app/hooks/useCurrentUser";
import { Modal } from "../Modal";
import { useSWRConfig } from "swr";
import { useEditModal } from "@/app/hooks/useEditModal";
import { useCallback, useState } from "react";
import { ImageUpload } from "../ImageUpload";
import { Input } from "../Input";
import toast from "react-hot-toast";

export const EditModal = () => {

    const { data: currentUser, mutate: mutateCurrentUser } = useCurrentUser();
    const { mutate } = useSWRConfig();
    const editModal = useEditModal();

    const [profileImage, setProfileImage] = useState(currentUser?.profileImage ?? "");
    const [coverImage, setCoverImage] = useState(currentUser?.coverImage ?? "");
    const [name, setName] = useState(currentUser?.name ?? "");
    const [username, setUsername] = useState(currentUser?.username ?? "");
    const [bio, setBio] = useState(currentUser?.bio ?? "");
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = useCallback(async () => {
        try {
            setIsLoading(true);

            const res = await fetch("/api/edit", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, username, bio, profileImage, coverImage })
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

            toast.success("Updated");
            editModal.onClose();
        } catch(error) {
            console.log(error);
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    }, [name, username, bio, profileImage, coverImage, mutateCurrentUser, mutate, editModal]);

    const bodyContent = (
        <div className="flex flex-col gap-4">
            <ImageUpload 
                value={profileImage}
                disabled={isLoading}
                onChange={(image) => setProfileImage(image)}
                label="Upload profile image"
            />
            <ImageUpload 
                value={coverImage}
                disabled={isLoading}
                onChange={(image) => setCoverImage(image)}
                label="Upload cover image"
            />
            <Input 
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                disabled={isLoading}
            />
            <Input 
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                disabled={isLoading}
            />
            <Input 
                placeholder="Bio"
                onChange={(e) => setBio(e.target.value)}
                value={bio}
                disabled={isLoading}
            />
        </div>
    );

    return (
        <Modal 
            disabled={isLoading}
            isOpen={editModal.isOpen}
            title="Edit your profile"
            actionLabel="Save"
            onClose={editModal.onClose}
            onSubmit={onSubmit}
            body={bodyContent}
        />
    );
}