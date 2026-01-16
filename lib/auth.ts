import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import { connectToDatabase } from "./database";
import bcrypt from "bcryptjs";
import User from "@/model/user";

export const authOptions: NextAuthOptions = {
  providers: [
    // ✅ Google login disabled for now (until OAuth setup is completed)

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials || !credentials.username || !credentials.password) {
          throw new Error("Please provide both username and password.");
        }

        if (credentials.password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }

        await connectToDatabase();

        const user = await User.findOne({
          username: credentials.username,
        });

        if (!user) {
          throw new Error("No user found with the given username.");
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValid) {
          throw new Error("Incorrect password.");
        }

        return {
          id: user._id.toString(),
          username: user.username,
          isAccepting: user.isAccepting,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.isAccepting = user.isAccepting;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.username = token.username as string;
        session.user.isAccepting = token.isAccepting as boolean;
      }
      return session;
    },

    async redirect({ baseUrl }) {
      return `${baseUrl}/dashboard`;
    },
  },

  pages: {
    signIn: "/signin",
    error: "/signin",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};
