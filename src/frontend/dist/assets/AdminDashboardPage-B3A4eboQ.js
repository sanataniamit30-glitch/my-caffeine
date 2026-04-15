import { b as useActor, d as useQuery, j as jsxRuntimeExports, f as formatIndianNumber, T as TEAM_MEMBERS, g as createActor } from "./index-DpPyyYJT.js";
function getMemberHindiName(memberId) {
  var _a;
  return ((_a = TEAM_MEMBERS.find((m) => m.id === memberId)) == null ? void 0 : _a.nameHindi) ?? memberId;
}
function getRoleHindi(memberId) {
  var _a;
  return ((_a = TEAM_MEMBERS.find((m) => m.id === memberId)) == null ? void 0 : _a.roleHindi) ?? "";
}
function formatTimestamp(ts) {
  const ms = Number(ts / 1000000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("hi-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}
function MemberStatCard({ member }) {
  const teamMember = TEAM_MEMBERS.find((m) => m.id === member.id);
  const initial = ((teamMember == null ? void 0 : teamMember.nameHindi) ?? member.nameHindi ?? "?").charAt(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-2xl shadow-warm border border-border p-4 flex flex-col gap-3",
      "data-ocid": `admin.member_card.${member.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-primary font-bold text-base",
              style: { fontFamily: "var(--font-devanagari)" },
              children: initial
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "font-bold text-foreground text-base leading-tight",
                style: { fontFamily: "var(--font-devanagari)" },
                children: [
                  (teamMember == null ? void 0 : teamMember.nameHindi) ?? member.nameHindi,
                  (teamMember == null ? void 0 : teamMember.isAdmin) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-[10px] bg-primary/15 text-primary px-1.5 py-0.5 rounded-full font-semibold", children: "एडमिन" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-muted-foreground text-xs",
                style: { fontFamily: "var(--font-devanagari)" },
                children: (teamMember == null ? void 0 : teamMember.roleHindi) ?? getRoleHindi(member.id)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-xl p-2.5 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[10px] text-muted-foreground mb-0.5",
                style: { fontFamily: "var(--font-devanagari)" },
                children: "साप्ताहिक"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary", children: formatIndianNumber(Number(member.weeklyCount)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-xl p-2.5 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[10px] text-muted-foreground mb-0.5",
                style: { fontFamily: "var(--font-devanagari)" },
                children: "मासिक"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary", children: formatIndianNumber(Number(member.monthlyCount)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/40 rounded-xl p-2.5 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[10px] text-muted-foreground mb-0.5",
                style: { fontFamily: "var(--font-devanagari)" },
                children: "कुल जाप"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: formatIndianNumber(Number(member.allTimeCount)) })
          ] })
        ] })
      ]
    }
  );
}
function HistoryEntryRow({
  entry,
  index
}) {
  const isPositive = entry.diff > 0n;
  const memberName = getMemberHindiName(entry.memberId);
  const oldCount = formatIndianNumber(Number(entry.oldCount));
  const newCount = formatIndianNumber(Number(entry.newCount));
  const diffAbs = formatIndianNumber(
    Number(entry.diff > 0n ? entry.diff : -entry.diff)
  );
  const timeStr = formatTimestamp(entry.timestamp);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-2xl border border-border overflow-hidden shadow-warm",
      "data-ocid": `admin.history_entry.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: [
              "h-1 w-full",
              isPositive ? "bg-primary/60" : "bg-destructive/50"
            ].join(" ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: [
                "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-base mt-0.5",
                isPositive ? "bg-primary/15 text-primary" : "bg-destructive/10 text-destructive"
              ].join(" "),
              "aria-label": isPositive ? "संख्या बढ़ाई" : "संख्या घटाई",
              children: isPositive ? "↑" : "↓"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-sm font-bold text-foreground leading-snug",
                style: { fontFamily: "var(--font-devanagari)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: memberName }),
                  " ने संख्या बदली"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted/70 text-muted-foreground px-2 py-0.5 rounded-lg font-mono", children: [
                "पुरानी: ",
                oldCount
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "→" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted/70 text-foreground px-2 py-0.5 rounded-lg font-mono font-semibold", children: [
                "नई: ",
                newCount
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1.5 flex-wrap gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: [
                    "text-xs font-bold px-2.5 py-0.5 rounded-full",
                    isPositive ? "bg-primary/15 text-primary" : "bg-destructive/10 text-destructive"
                  ].join(" "),
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: [
                    isPositive ? "↑ बढ़ाया" : "↓ घटाया",
                    " ",
                    isPositive ? "+" : "-",
                    diffAbs
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-[11px] text-muted-foreground",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: [
                    "🕐 ",
                    timeStr
                  ]
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function AdminDashboardPage({
  isAdmin
}) {
  const { actor, isFetching } = useActor(createActor);
  const { data: membersStats, isLoading: loadingMembers } = useQuery({
    queryKey: ["adminMembersStats"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMembersWithStats();
    },
    enabled: !!actor && !isFetching && isAdmin,
    refetchInterval: 1e4
  });
  const { data: manualEntries, isLoading: loadingEntries } = useQuery({
    queryKey: ["adminManualEntries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getManualEntries();
    },
    enabled: !!actor && !isFetching && isAdmin,
    refetchInterval: 1e4
  });
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-full gap-4 px-6",
        "data-ocid": "admin.access_denied",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl", children: "🔒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-center text-foreground text-lg font-semibold",
              style: { fontFamily: "var(--font-devanagari)" },
              children: "यह पेज केवल एडमिन के लिए है।"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-center text-muted-foreground text-sm",
              style: { fontFamily: "var(--font-devanagari)" },
              children: "केवल अमित इस पेज को देख सकते हैं।"
            }
          )
        ]
      }
    );
  }
  const sortedHistory = manualEntries ? [...manualEntries].sort((a, b) => b.timestamp > a.timestamp ? 1 : -1) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-y-auto bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 py-4 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-xl font-bold text-foreground",
          style: { fontFamily: "var(--font-devanagari)" },
          "data-ocid": "admin.page_header",
          children: "📊 एडमिन डैशबोर्ड"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-muted-foreground mt-0.5",
          style: { fontFamily: "var(--font-devanagari)" },
          children: "टीम की पूरी प्रगति एक नज़र में"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "admin.history_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-sm font-bold text-muted-foreground uppercase tracking-wide",
              style: { fontFamily: "var(--font-devanagari)" },
              children: "📋 संख्या बदलाव का पूरा इतिहास"
            }
          ),
          !loadingEntries && sortedHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold", children: [
            sortedHistory.length,
            " बदलाव"
          ] })
        ] }),
        loadingEntries ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col gap-2",
            "data-ocid": "admin.history.loading_state",
            children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card rounded-2xl h-20 animate-pulse border border-border"
              },
              i
            ))
          }
        ) : sortedHistory.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", "data-ocid": "admin.history_list", children: sortedHistory.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          HistoryEntryRow,
          {
            entry,
            index: i
          },
          `${entry.memberId}-${entry.timestamp}`
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-2xl p-6 text-center border border-border",
            "data-ocid": "admin.history.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl mb-2", children: "📭" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-muted-foreground text-sm",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: "अभी तक कोई मैन्युअल बदलाव नहीं हुआ।"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-muted-foreground text-xs mt-1",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: "जब कोई सदस्य संख्या बदलेगा, यहाँ दिखेगा।"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "admin.members_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-sm font-bold text-muted-foreground uppercase tracking-wide mb-3",
            style: { fontFamily: "var(--font-devanagari)" },
            children: "👥 सदस्य आँकड़े"
          }
        ),
        loadingMembers ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 gap-3",
            "data-ocid": "admin.members.loading_state",
            children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card rounded-2xl h-28 animate-pulse border border-border"
              },
              i
            ))
          }
        ) : membersStats && membersStats.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 gap-3",
            "data-ocid": "admin.members_list",
            children: membersStats.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsx(MemberStatCard, { member }, member.id))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-card rounded-2xl p-6 text-center border border-border",
            "data-ocid": "admin.members.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-muted-foreground text-sm",
                style: { fontFamily: "var(--font-devanagari)" },
                children: "कोई डेटा उपलब्ध नहीं है।"
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
    ] })
  ] });
}
export {
  AdminDashboardPage as default
};
