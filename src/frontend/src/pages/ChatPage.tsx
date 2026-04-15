import { useChat } from "@/hooks/useChat";
import { TEAM_MEMBERS } from "@/types";
import { MessageSquare, Send } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const AVATAR_COLORS = [
  "oklch(0.6 0.18 38)",
  "oklch(0.68 0.14 18)",
  "oklch(0.55 0.18 95)",
  "oklch(0.58 0.15 250)",
  "oklch(0.6 0.14 160)",
];

function getAvatarColor(memberId: string): string {
  const idx = TEAM_MEMBERS.findIndex((m) => m.id === memberId);
  return AVATAR_COLORS[idx >= 0 ? idx % AVATAR_COLORS.length : 0];
}

function getHindiInitial(name: string): string {
  return name.charAt(0);
}

function formatTime(timestamp: bigint): string {
  const ms = Number(timestamp / 1_000_000n);
  const d = new Date(ms);
  const now = new Date();
  const isToday =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (isToday) {
    return d.toLocaleTimeString("hi-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return d.toLocaleDateString("hi-IN", { day: "numeric", month: "short" });
}

function formatDayLabel(timestamp: bigint): string {
  const ms = Number(timestamp / 1_000_000n);
  const d = new Date(ms);
  const now = new Date();
  const isToday =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (isToday) return "आज";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();
  if (isYesterday) return "कल";
  return d.toLocaleDateString("hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getDayKey(timestamp: bigint): string {
  const ms = Number(timestamp / 1_000_000n);
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

interface ChatPageProps {
  activeMemberId: string;
}

export default function ChatPage({ activeMemberId }: ChatPageProps) {
  const activeMember = TEAM_MEMBERS.find((m) => m.id === activeMemberId);
  const activeMemberName = activeMember?.nameHindi ?? "अमित";

  const { messages, isLoading, isSending, sendMessage } = useChat(
    activeMemberId,
    activeMemberName,
  );
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const prevCountRef = useRef(0);
  useEffect(() => {
    if (messages.length !== prevCountRef.current) {
      prevCountRef.current = messages.length;
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  });

  const handleSend = useCallback(() => {
    if (!draft.trim() || isSending) return;
    sendMessage(draft);
    setDraft("");
    inputRef.current?.focus();
  }, [draft, isSending, sendMessage]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  // Group messages by day
  const grouped: { dayKey: string; label: string; msgs: typeof messages }[] =
    [];
  for (const msg of messages) {
    const dayKey = getDayKey(msg.timestamp);
    const last = grouped[grouped.length - 1];
    if (!last || last.dayKey !== dayKey) {
      grouped.push({
        dayKey,
        label: formatDayLabel(msg.timestamp),
        msgs: [msg],
      });
    } else {
      last.msgs.push(msg);
    }
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      {/* Header */}
      <div className="flex-shrink-0 bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-warm">
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <MessageSquare size={18} className="text-primary" />
        </div>
        <div>
          <h1
            className="text-base font-bold text-foreground text-devanagari-heading leading-tight"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            टीम गपशप
          </h1>
          <p
            className="text-xs text-muted-foreground"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            सभी सदस्यों के साथ बात करें
          </p>
        </div>
      </div>

      {/* Messages area */}
      <div
        className="flex-1 overflow-y-auto px-3 py-2 space-y-1"
        data-ocid="chat.list"
      >
        {isLoading && (
          <div
            className="flex flex-col gap-3 py-6"
            data-ocid="chat.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}
              >
                <div className="w-8 h-8 rounded-full bg-muted animate-pulse flex-shrink-0" />
                <div
                  className={`h-10 rounded-2xl bg-muted animate-pulse ${i % 2 === 0 ? "w-36" : "w-48"}`}
                />
              </div>
            ))}
          </div>
        )}

        {!isLoading && messages.length === 0 && (
          <div
            className="flex flex-col items-center justify-center h-full py-16 gap-4"
            data-ocid="chat.empty_state"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageSquare size={28} className="text-primary/60" />
            </div>
            <p
              className="text-center text-muted-foreground text-sm leading-relaxed"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              कोई संदेश नहीं
              <br />
              <span className="text-primary font-semibold">पहला संदेश भेजें!</span>
            </p>
          </div>
        )}

        {!isLoading &&
          grouped.map(({ dayKey, label, msgs }) => (
            <div key={dayKey}>
              {/* Day separator */}
              <div className="flex items-center gap-2 py-3">
                <div className="flex-1 h-px bg-border" />
                <span
                  className="text-xs text-muted-foreground px-2 bg-background"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  {label}
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Messages for this day */}
              <div className="flex flex-col gap-2">
                {msgs.map((msg, idx) => {
                  const isMine = msg.senderId === activeMemberId;
                  const avatarColor = getAvatarColor(msg.senderId);
                  const initial = getHindiInitial(msg.senderName);

                  return (
                    <div
                      key={msg.id}
                      data-ocid={`chat.item.${idx + 1}`}
                      className={`flex items-end gap-2 ${isMine ? "flex-row-reverse" : ""}`}
                    >
                      {/* Avatar */}
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-card"
                        style={{ background: avatarColor }}
                        aria-label={msg.senderName}
                      >
                        {initial}
                      </div>

                      {/* Bubble */}
                      <div
                        className={`max-w-[72%] ${isMine ? "items-end" : "items-start"} flex flex-col gap-0.5`}
                      >
                        {/* Sender name (only for others' messages) */}
                        {!isMine && (
                          <span
                            className="text-xs text-muted-foreground px-1"
                            style={{ fontFamily: "var(--font-devanagari)" }}
                          >
                            {msg.senderName}
                          </span>
                        )}

                        <div
                          className={[
                            "px-3 py-2 rounded-2xl text-sm leading-relaxed break-words",
                            isMine
                              ? "bg-primary text-primary-foreground rounded-br-sm"
                              : "bg-card text-foreground border border-border rounded-bl-sm",
                          ].join(" ")}
                          style={{ fontFamily: "var(--font-devanagari)" }}
                        >
                          {msg.content}
                        </div>

                        {/* Timestamp */}
                        <span className="text-[10px] text-muted-foreground px-1">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="flex-shrink-0 bg-card border-t border-border px-3 py-2.5 flex items-center gap-2 shadow-warm">
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="संदेश लिखें..."
          disabled={isSending}
          data-ocid="chat.input"
          className={[
            "flex-1 bg-background border border-input rounded-full px-4 py-2 text-sm",
            "text-foreground placeholder:text-muted-foreground outline-none",
            "focus:ring-2 focus:ring-ring transition-smooth",
            isSending ? "opacity-60" : "",
          ].join(" ")}
          style={{ fontFamily: "var(--font-devanagari)" }}
          aria-label="संदेश लिखें"
          maxLength={500}
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!draft.trim() || isSending}
          data-ocid="chat.submit_button"
          aria-label="भेजें"
          className={[
            "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
            "bg-primary text-primary-foreground transition-smooth",
            "focus-visible:ring-2 focus-visible:ring-ring outline-none",
            draft.trim() && !isSending
              ? "shadow-warm hover:opacity-90 active:scale-95"
              : "opacity-40 cursor-not-allowed",
          ].join(" ")}
        >
          <Send size={16} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}
