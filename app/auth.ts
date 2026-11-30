import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import prisma from "./libs/prismadb";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "text"},
                password: { label: "Password", type: "password"},
            },
            async authorize(credentials) {
                const email = credentials?.email;
                const password = credentials?.password;

                if(typeof email !== "string" || typeof password !== "string") { return null; }

                const user = await prisma.user.findUnique({ where: { email } });

                if(!user || !user.hashedPassword) { return null; }

                const isCorrectPassword = await bcrypt.compare(password, user.hashedPassword);

                if(!isCorrectPassword) { return null; }

                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                };
            }
        })
    ],
    session: { strategy: "jwt" },
    callbacks: {
        session({ session, token }) {
            if(token.sub) {
                session.user.id = token.sub;
            }
            return session;
        }
    },
});