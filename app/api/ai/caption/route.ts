import { NextResponse } from "next/server";
import OpenAI from "openai";

// ✅ Offline fallback captions (Demo Mode)
function getFallbackCaptions(topic: string) {
  const t = topic.trim();

  return [
    `Anonymous thought: ${t}... but I’m still here.`,
    `${t} — silent, but loud inside.`,
    `Not everything needs a name. Just feelings. (${t})`,
    `Today’s mood: ${t}. No explanation.`,
    `If you get it, you get it. (${t})`,
  ];
}

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { success: false, message: "Prompt is required" },
        { status: 400 }
      );
    }

    const cleanedPrompt = prompt.trim();

    // ✅ If no API key → return fallback captions
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        success: true,
        mode: "fallback",
        captions: getFallbackCaptions(cleanedPrompt),
      });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const systemPrompt = `
You are a caption generator for an anonymous messaging app called WhisperBox.
Generate short, catchy, modern captions.
Return exactly 5 captions, each on a new line. No numbering. No emojis.
`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Topic/Mood: ${cleanedPrompt}` },
        ],
        temperature: 0.9,
        max_tokens: 200,
      });

      const text = completion.choices?.[0]?.message?.content || "";

      const captions = text
        .split("\n")
        .map((c) => c.trim())
        .filter((c) => c.length > 0);

      return NextResponse.json({
        success: true,
        mode: "openai",
        captions:
          captions.length > 0 ? captions : getFallbackCaptions(cleanedPrompt),
      });
    } catch {
      // ✅ If API key invalid / billing issue → fallback captions
      return NextResponse.json({
        success: true,
        mode: "fallback",
        captions: getFallbackCaptions(cleanedPrompt),
      });
    }
  } catch (error) {
    console.error("AI Caption Error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
