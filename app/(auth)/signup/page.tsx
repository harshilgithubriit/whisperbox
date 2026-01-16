import type { Metadata } from "next";
import SignUpForm from "@/components/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up – WhisperBox",
  description:
    "Create your WhisperBox account to start receiving anonymous messages privately.",
};

export default function Page() {
  return <SignUpForm />;
}
