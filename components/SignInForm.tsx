"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function SignInForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    await signIn("credentials", {
      username,
      password,
      redirect: true,
      callbackUrl: "/dashboard",
    });

    setLoading(false);
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-xl bg-black p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white">
        Welcome to WhisperBox
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Log in to receive anonymous messages.
      </p>

      <p className="mt-2 text-sm text-gray-400">
        Don’t have an account?{" "}
        <Link href="/signup" className="text-blue-400 hover:underline">
          Sign up
        </Link>
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            type="text"
            placeholder="harshil_dev"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-white py-2 font-semibold text-black hover:bg-gray-200 transition"
        >
          {loading ? "Signing in..." : "Sign in →"}
        </button>
      </form>
    </div>
  );
}
