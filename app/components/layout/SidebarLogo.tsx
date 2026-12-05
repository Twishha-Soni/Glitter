'use client'

import { useRouter } from "next/navigation"
import { TbMessageChatbotFilled } from "react-icons/tb";


export const SidebarLogo = () => {

    const router = useRouter();
    return (
        <div 
        onClick={() => router.push('/')}
        className="
            rounded-full
            h-15
            w-15
            p-4
            flex
            items-center
            justify-center
            hover:bg-blue-300
            hover:bg-opacity-10
            cursor-pointer
            transition
        ">
            <TbMessageChatbotFilled size={28} color="white" />
        </div>
    );
}