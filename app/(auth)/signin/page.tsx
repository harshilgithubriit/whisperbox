import type { Metadata } from "next";
import SignInForm from "@/components/SignInForm";

export const metadata: Metadata = {
  title: "Sign In – WhisperBox",
  description: "Sign in to WhisperBox and receive anonymous messages privately.",
};

export default function Page() {
  return <SignInForm />;
}
