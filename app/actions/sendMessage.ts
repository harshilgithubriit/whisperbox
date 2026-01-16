"use server";

import { connectToDatabase } from "@/lib/database";
import Message from "@/model/message";
import User from "@/model/user";
import OpenAI from "openai";

interface SendMessageProps {
  username: string;
  message: string;
}

// ✅ Helper function: AI Toxicity Check
async function checkToxicityWithAI(message: string) {
  try {
    // ✅ If API key missing → allow message (no crash)
    if (!process.env.OPENAI_API_KEY) {
      return {
        status: "approved" as const,
        toxicityScore: 0,
        isFlagged: false,
      };
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const moderationPrompt = `
You are a content moderation system for an anonymous messaging app.
Analyze the message and return ONLY valid JSON in this format:
{
  "toxicityScore": number between 0 and 1,
  "status": "approved" | "flagged" | "blocked",
  "reason": "short reason"
}
No extra text.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,
      max_tokens: 120,
      messages: [
        { role: "system", content: moderationPrompt },
        { role: "user", content: `Message: ${message}` },
      ],
    });

    const raw = completion.choices?.[0]?.message?.content?.trim() || "";
    const parsed = JSON.parse(raw);

    const toxicityScore = Number(parsed.toxicityScore ?? 0);
    const status = parsed.status as "approved" | "flagged" | "blocked";

    return {
      status: status ?? "approved",
      toxicityScore: Number.isFinite(toxicityScore) ? toxicityScore : 0,
      isFlagged: status === "flagged",
    };
  } catch {
    // ✅ If OpenAI fails (invalid key/billing/network) → allow message
    console.log("AI moderation failed, allowing message.");
    return {
      status: "approved" as const,
      toxicityScore: 0,
      isFlagged: false,
    };
  }
}

export async function sendMessageAction({
  username,
  message,
}: SendMessageProps) {
  try {
    const trimmedUsername = username?.trim();
    const trimmedMessage = message?.trim();

    // Basic input validation
    if (!trimmedUsername || !trimmedMessage) {
      return {
        status: "error",
        message: "Username and message cannot be empty.",
      };
    }

    if (trimmedMessage.length < 3) {
      return {
        status: "error",
        message: "Message must be at least 3 characters long.",
      };
    }

    if (trimmedMessage.length > 300) {
      return {
        status: "error",
        message: "Message is too long (maximum 300 characters allowed).",
      };
    }

    await connectToDatabase();

    // Find the receiver by username
    const receiver = await User.findOne({ username: trimmedUsername });

    if (!receiver) {
      return {
        status: "error",
        message: "No user found with the given username.",
      };
    }

    if (!receiver.isAccepting) {
      return {
        status: "error",
        message: "This user is currently not accepting messages.",
      };
    }

    // ✅ AI Moderation (Toxic Filter)
    const moderationResult = await checkToxicityWithAI(trimmedMessage);

    // If blocked → reject before saving
    if (moderationResult.status === "blocked") {
      return {
        status: "error",
        message: "Message blocked due to toxic / abusive content.",
      };
    }

    await Message.create({
      receiverId: receiver._id,
      message: trimmedMessage,

      // ✅ Store moderation data
      status: moderationResult.status,
      toxicityScore: moderationResult.toxicityScore,
      isFlagged: moderationResult.isFlagged,
    });

    return {
      status: "success",
      message:
        moderationResult.status === "flagged"
          ? "Message delivered (flagged for review)."
          : "Your anonymous message has been delivered successfully.",
    };
  } catch (error) {
    console.error("sendMessageAction error:", error);
    return {
      status: "error",
      message: "Something went wrong while sending the message.",
    };
  }
}
