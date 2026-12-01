'use client'

import Image from "next/image";
import { useCallback } from "react";
import toast from "react-hot-toast";
import { useDropzone } from "react-dropzone";

interface ImageUploadProps {
    onChange: (base64: string) => void;
    label: string;
    value?: string;
    disabled?: boolean;
}

const MAX_BYTES = 3_000_000; // 3MB

export const ImageUpload: React.FC<ImageUploadProps> = ({ onChange, label, value, disabled }) => {

    const handleDrop = useCallback((files: File[]) => {
        const file = files[0];

        if(!file) return;

        if(file.size > MAX_BYTES) {
            toast.error("Image is too large (max 1MB)");
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            onChange(event.target?.result as string);
        };

        reader.readAsDataURL(file);
    }, [onChange]);

    const { getRootProps, getInputProps } = useDropzone({
        maxFiles: 1,
        onDrop: handleDrop,
        disabled,
        accept: { "image/jpeg": [], "image/png": [] },
    });

    return (
        <div
            {...getRootProps({
                className: 
                    "w-full p-4 text-white text-center border-2 border-dotted rounded-md border-neutral-700 cursor-pointer"
            })}
        >
            <input {...getInputProps()} />
            {value ? (
                <div className="flex items-center justify-center">
                    <Image src={value} height={100} width={100} alt="Uploaded Image" />
                </div>
            ) : (
                <p className="text-white">{label}</p>
            )}
        </div>
    );
}