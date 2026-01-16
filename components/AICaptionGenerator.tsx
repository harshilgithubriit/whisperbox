"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const AICaptionGenerator = () => {
  const [topic, setTopic] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [captions, setCaptions] = React.useState<string[]>([]);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast("Please enter a topic or mood");
      return;
    }

    setLoading(true);
    setCaptions([]);

    try {
      const res = await fetch("/api/ai/caption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: topic }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast(data.message || "Failed to generate captions");
        setLoading(false);
        return;
      }

      setCaptions(data.captions || []);
      toast("Captions generated ✅");
    } catch  {
      toast("Error generating captions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full border border-neutral-800 rounded-xl p-5 mt-6">
      <h2 className="text-xl font-semibold mb-2">AI Caption Generator ✨</h2>
      <p className="text-sm text-gray-500 mb-4">
        Enter a mood/topic and get caption ideas for WhisperBox.
      </p>

      <div className="flex gap-3 flex-col sm:flex-row">
        <Input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. late night thoughts, gym motivation, heartbreak..."
        />
        <Button onClick={handleGenerate} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </Button>
      </div>

      {captions.length > 0 && (
        <div className="mt-5 space-y-2">
          <p className="text-sm text-gray-400">Generated Captions:</p>
          <div className="rounded-lg border border-neutral-800 p-4 space-y-2">
            {captions.map((cap, idx) => (
              <p
                key={idx}
                className="text-sm text-white bg-neutral-900 rounded-md px-3 py-2"
              >
                {cap}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
