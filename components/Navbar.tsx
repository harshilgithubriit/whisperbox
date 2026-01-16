"use client";

import { ModeToggle } from "./ModeToggle";
import { Button } from "./ui/button";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export const Navbar = () => {
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <nav className="flex justify-between items-center py-3 max-w-7xl mx-auto px-5">
      <h1
        className="text-2xl font-extrabold tracking-tight cursor-pointer hover:opacity-90"
        onClick={() => router.push("/")}
      >
        WhisperBox
      </h1>

      <div className="flex gap-4 items-center">
        <ModeToggle />

        {session?.user?.username && (
          <span className="hidden sm:block text-sm text-gray-400">
            Hi, <b>{session.user.username}</b>
          </span>
        )}

        {session?.user ? (
          <Button onClick={() => signOut({ callbackUrl: "/" })}>Logout</Button>
        ) : (
          <Button onClick={() => router.push("/signin")}>Login</Button>
        )}
      </div>
    </nav>
  );
};
