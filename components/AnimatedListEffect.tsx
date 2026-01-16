"use client";

import { cn } from "@/lib/utils";
import { AnimatedList } from "@/components/ui/animated-list";
import { toast } from "sonner";

interface Item {
  name: string;
  description: string;
  icon: string;
  color: string;
  time: string;
}

let notifications = [
  {
    name: "What's a skill you're secretly proud of mastering?",
    description: "Self Reflection",
    time: "Suggested",
    icon: "💬",
    color: "#FF3D71",
  },
  {
    name: "What kind of positive impact do you hope to make on the world in the future?",
    description: "Deep Thought",
    time: "Suggested",
    icon: "👤",
    color: "#FFB800",
  },
  {
    name: "If your code could talk, what would it say about you?",
    description: "Fun Question",
    time: "Suggested",
    icon: "💻",
    color: "#6C63FF",
  },
  {
    name: "Describe your perfect productivity setup.",
    description: "Anonymous Prompt",
    time: "Suggested",
    icon: "🖥️",
    color: "#00C9A7",
  },
  {
    name: "What’s the weirdest bug you’ve ever encountered?",
    description: "Icebreaker",
    time: "Suggested",
    icon: "🐞",
    color: "#FF3E00",
  },
  {
    name: "What does your dream open-source project look like?",
    description: "Vibe Check",
    time: "Suggested",
    icon: "🚀",
    color: "#1E86FF",
  },
  {
    name: "What’s a tech tool you can't live without?",
    description: "Quick Poll",
    time: "Suggested",
    icon: "🛠️",
    color: "#FF6F91",
  },
  {
    name: "Which developer superpower do you wish you had?",
    description: "Fun Question",
    time: "Suggested",
    icon: "🧠",
    color: "#7B61FF",
  },
  {
    name: "How do you overcome creative blocks when coding?",
    description: "Anonymous Prompt",
    time: "Suggested",
    icon: "🧩",
    color: "#00BFA6",
  },
  {
    name: "Share a proud moment from your dev journey.",
    description: "Confession",
    time: "Suggested",
    icon: "🏆",
    color: "#FFD700",
  },
];

notifications = Array.from({ length: 10 }, () => notifications).flat();

const Notification = ({ name, description, icon, color, time }: Item) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(name);
      toast("Prompt copied ✅");
    } catch  {
      toast("Failed to copy ❌");
    }
  };

  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full md:w-[90%] cursor-pointer overflow-hidden rounded-2xl p-4",
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        "transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
      )}
    >
      <div className="flex flex-row items-start gap-3">
        <div
          className="flex size-10 items-center justify-center rounded-2xl shrink-0"
          style={{ backgroundColor: color }}
        >
          <span className="text-lg">{icon}</span>
        </div>

        <div className="flex flex-col overflow-hidden w-full">
          <div className="flex items-start justify-between gap-3 w-full">
            <figcaption className="flex flex-col w-full">
              <span className="text-sm sm:text-lg font-medium dark:text-white break-words whitespace-normal">
                {name}
              </span>

              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-500">{time}</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs font-normal dark:text-white/60">
                  {description}
                </span>
              </div>
            </figcaption>

            {/* ✅ Copy Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCopy();
              }}
              className="text-xs px-3 py-1 rounded-lg border border-neutral-700 bg-neutral-900 text-white hover:opacity-80 transition shrink-0"
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    </figure>
  );
};

export function AnimatedListEffect({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-[500px] w-full flex-col overflow-hidden p-2",
        className
      )}
    >
      <AnimatedList>
        {notifications.map((item, idx) => (
          <Notification {...item} key={idx} />
        ))}
      </AnimatedList>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background" />
    </div>
  );
}
