import { Sparkles, Send } from "lucide-react";

import AssistantBubble from "./AssistantBubble";
import UserBubble from "./UserBubble";


const ChatMock = () => {
  return (
    <div className="w-full max-w-xl">
      <div
        className="
          overflow-hidden rounded-3xl border border-border
          bg-background/70 shadow-sm backdrop-blur-xl
        "
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <span
              className="
                inline-flex h-8 w-8 items-center justify-center
                rounded-xl border border-border bg-secondary
              "
            >
              <Sparkles className="h-4 w-4 text-foreground" />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                AI Assistant
              </p>
              <p className="text-[11px] text-muted-foreground">
                Data Science Masterclass · Module 3 · Data Engineering
              </p>
            </div>
          </div>
          <span
            className="
              h-2 w-2 rounded-full bg-foreground/70
            "
            aria-hidden
          />
        </div>

        <div className="space-y-4 px-5 py-6">
          <UserBubble>
            Explain Context API in simple terms.
          </UserBubble>

          <AssistantBubble>
            Think of Context as a shared backpack. Instead of passing props
            down every component, you put what you need in the backpack once,
            and any component can reach in and grab it — no matter how deep
            it is in the tree.
          </AssistantBubble>

          <UserBubble>Give me a small example.</UserBubble>

          <AssistantBubble>
            Sure — imagine a `ThemeContext`. You set it at the top of your
            app, and any button, card, or modal can read the current theme
            without receiving it as a prop.
          </AssistantBubble>
        </div>

        <div className="border-t border-border px-5 py-4">
          <div
            className="
              flex items-center gap-3 rounded-full
              border border-border bg-secondary/60 px-4 py-2.5
            "
          >
            <span className="flex-1 text-sm text-muted-foreground">
              Ask anything about this lesson…
            </span>
            <span
              className="
                inline-flex h-7 w-7 items-center justify-center
                rounded-full bg-foreground text-primary-foreground
              "
            >
              <Send className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatMock;