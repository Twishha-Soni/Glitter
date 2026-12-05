import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Sidebar } from "./components/layout/Sidebar";
import { FollowBar } from "./components/layout/FollowBar";
import { LoginModal } from "./components/modals/LoginModal";
import { RegisterModal } from "./components/modals/RegisterModal";
import Providers from "./components/Providers";
import { EditModal } from "./components/modals/EditModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Glitter",
  description: "A small social app built with Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <LoginModal />
          <RegisterModal />
          <EditModal />
          <div className="h-screen bg-black">
            <div className="container h-full mx-auto xl-px-30 max-w-12xl">
              <div className="grid grid-cols-4 h-full">
                <Sidebar />
                <div className="
                  col-span-3
                  lg:col-span-2
                  border-x-[1px]
                  border-neutral-800
                ">
                  {children}
                </div>
                <FollowBar />
              </div>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
