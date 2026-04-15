import { c as createLucideIcon, b as useActor, e as useQueryClient, d as useQuery, r as reactExports, g as createActor, T as TEAM_MEMBERS, j as jsxRuntimeExports, M as MessageSquare } from "./index-DpPyyYJT.js";
import { u as useMutation } from "./useMutation-BnktPlMU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function useChat(activeMemberId, activeMemberName) {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const messagesQuery = useQuery({
    queryKey: ["chatMessages"],
    queryFn: async () => {
      if (!actor) return [];
      const backendActor = actor;
      const msgs = await backendActor.getChatMessages();
      return msgs.sort((a, b) => Number(a.timestamp) - Number(b.timestamp));
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e3
  });
  const sendMutation = useMutation({
    mutationFn: async (content) => {
      if (!actor) throw new Error("Actor not ready");
      const backendActor = actor;
      await backendActor.sendChatMessage(
        activeMemberId,
        activeMemberName,
        content
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatMessages"] });
    }
  });
  const sendMessage = reactExports.useCallback(
    (content) => {
      if (content.trim()) {
        sendMutation.mutate(content.trim());
      }
    },
    [sendMutation]
  );
  return {
    messages: messagesQuery.data ?? [],
    isLoading: messagesQuery.isLoading,
    isSending: sendMutation.isPending,
    sendMessage
  };
}
const AVATAR_COLORS = [
  "oklch(0.6 0.18 38)",
  "oklch(0.68 0.14 18)",
  "oklch(0.55 0.18 95)",
  "oklch(0.58 0.15 250)",
  "oklch(0.6 0.14 160)"
];
function getAvatarColor(memberId) {
  const idx = TEAM_MEMBERS.findIndex((m) => m.id === memberId);
  return AVATAR_COLORS[idx >= 0 ? idx % AVATAR_COLORS.length : 0];
}
function getHindiInitial(name) {
  return name.charAt(0);
}
function formatTime(timestamp) {
  const ms = Number(timestamp / 1000000n);
  const d = new Date(ms);
  const now = /* @__PURE__ */ new Date();
  const isToday = d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  if (isToday) {
    return d.toLocaleTimeString("hi-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  return d.toLocaleDateString("hi-IN", { day: "numeric", month: "short" });
}
function formatDayLabel(timestamp) {
  const ms = Number(timestamp / 1000000n);
  const d = new Date(ms);
  const now = /* @__PURE__ */ new Date();
  const isToday = d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  if (isToday) return "आज";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = d.getDate() === yesterday.getDate() && d.getMonth() === yesterday.getMonth() && d.getFullYear() === yesterday.getFullYear();
  if (isYesterday) return "कल";
  return d.toLocaleDateString("hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function getDayKey(timestamp) {
  const ms = Number(timestamp / 1000000n);
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}
function ChatPage({ activeMemberId }) {
  const activeMember = TEAM_MEMBERS.find((m) => m.id === activeMemberId);
  const activeMemberName = (activeMember == null ? void 0 : activeMember.nameHindi) ?? "अमित";
  const { messages, isLoading, isSending, sendMessage } = useChat(
    activeMemberId,
    activeMemberName
  );
  const [draft, setDraft] = reactExports.useState("");
  const bottomRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  const prevCountRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    var _a;
    if (messages.length !== prevCountRef.current) {
      prevCountRef.current = messages.length;
      (_a = bottomRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
    }
  });
  const handleSend = reactExports.useCallback(() => {
    var _a;
    if (!draft.trim() || isSending) return;
    sendMessage(draft);
    setDraft("");
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, [draft, isSending, sendMessage]);
  const handleKeyDown = reactExports.useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );
  const grouped = [];
  for (const msg of messages) {
    const dayKey = getDayKey(msg.timestamp);
    const last = grouped[grouped.length - 1];
    if (!last || last.dayKey !== dayKey) {
      grouped.push({
        dayKey,
        label: formatDayLabel(msg.timestamp),
        msgs: [msg]
      });
    } else {
      last.msgs.push(msg);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-warm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18, className: "text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-base font-bold text-foreground text-devanagari-heading leading-tight",
            style: { fontFamily: "var(--font-devanagari)" },
            children: "टीम गपशप"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-muted-foreground",
            style: { fontFamily: "var(--font-devanagari)" },
            children: "सभी सदस्यों के साथ बात करें"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 overflow-y-auto px-3 py-2 space-y-1",
        "data-ocid": "chat.list",
        children: [
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-col gap-3 py-6",
              "data-ocid": "chat.loading_state",
              children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-end gap-2 ${i % 2 === 0 ? "flex-row-reverse" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-muted animate-pulse flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `h-10 rounded-2xl bg-muted animate-pulse ${i % 2 === 0 ? "w-36" : "w-48"}`
                      }
                    )
                  ]
                },
                i
              ))
            }
          ),
          !isLoading && messages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center h-full py-16 gap-4",
              "data-ocid": "chat.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 28, className: "text-primary/60" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-center text-muted-foreground text-sm leading-relaxed",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: [
                      "कोई संदेश नहीं",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "पहला संदेश भेजें!" })
                    ]
                  }
                )
              ]
            }
          ),
          !isLoading && grouped.map(({ dayKey, label, msgs }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs text-muted-foreground px-2 bg-background",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: msgs.map((msg, idx) => {
              const isMine = msg.senderId === activeMemberId;
              const avatarColor = getAvatarColor(msg.senderId);
              const initial = getHindiInitial(msg.senderName);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `chat.item.${idx + 1}`,
                  className: `flex items-end gap-2 ${isMine ? "flex-row-reverse" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-card",
                        style: { background: avatarColor },
                        "aria-label": msg.senderName,
                        children: initial
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: `max-w-[72%] ${isMine ? "items-end" : "items-start"} flex flex-col gap-0.5`,
                        children: [
                          !isMine && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-xs text-muted-foreground px-1",
                              style: { fontFamily: "var(--font-devanagari)" },
                              children: msg.senderName
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: [
                                "px-3 py-2 rounded-2xl text-sm leading-relaxed break-words",
                                isMine ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card text-foreground border border-border rounded-bl-sm"
                              ].join(" "),
                              style: { fontFamily: "var(--font-devanagari)" },
                              children: msg.content
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground px-1", children: formatTime(msg.timestamp) })
                        ]
                      }
                    )
                  ]
                },
                msg.id
              );
            }) })
          ] }, dayKey)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 bg-card border-t border-border px-3 py-2.5 flex items-center gap-2 shadow-warm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: inputRef,
          type: "text",
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          onKeyDown: handleKeyDown,
          placeholder: "संदेश लिखें...",
          disabled: isSending,
          "data-ocid": "chat.input",
          className: [
            "flex-1 bg-background border border-input rounded-full px-4 py-2 text-sm",
            "text-foreground placeholder:text-muted-foreground outline-none",
            "focus:ring-2 focus:ring-ring transition-smooth",
            isSending ? "opacity-60" : ""
          ].join(" "),
          style: { fontFamily: "var(--font-devanagari)" },
          "aria-label": "संदेश लिखें",
          maxLength: 500
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: handleSend,
          disabled: !draft.trim() || isSending,
          "data-ocid": "chat.submit_button",
          "aria-label": "भेजें",
          className: [
            "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
            "bg-primary text-primary-foreground transition-smooth",
            "focus-visible:ring-2 focus-visible:ring-ring outline-none",
            draft.trim() && !isSending ? "shadow-warm hover:opacity-90 active:scale-95" : "opacity-40 cursor-not-allowed"
          ].join(" "),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16, strokeWidth: 2.2 })
        }
      )
    ] })
  ] });
}
export {
  ChatPage as default
};
