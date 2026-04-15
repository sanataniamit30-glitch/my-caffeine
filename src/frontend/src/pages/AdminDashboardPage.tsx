import type { Backend } from "@/backend";
import { createActor } from "@/backend";
import type { ManualEntryLog, MemberInfo } from "@/backend.d";
import { TEAM_MEMBERS, formatIndianNumber } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

function getMemberHindiName(memberId: string): string {
  return TEAM_MEMBERS.find((m) => m.id === memberId)?.nameHindi ?? memberId;
}

function getRoleHindi(memberId: string): string {
  return TEAM_MEMBERS.find((m) => m.id === memberId)?.roleHindi ?? "";
}

/** Format a bigint timestamp (nanoseconds) to a Hindi-friendly date+time string */
function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("hi-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

// ─── Member Stat Card ────────────────────────────────────────────────────────

function MemberStatCard({ member }: { member: MemberInfo }) {
  const teamMember = TEAM_MEMBERS.find((m) => m.id === member.id);
  const initial = (teamMember?.nameHindi ?? member.nameHindi ?? "?").charAt(0);

  return (
    <div
      className="bg-card rounded-2xl shadow-warm border border-border p-4 flex flex-col gap-3"
      data-ocid={`admin.member_card.${member.id}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center flex-shrink-0">
          <span
            className="text-primary font-bold text-base"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            {initial}
          </span>
        </div>
        <div className="min-w-0">
          <p
            className="font-bold text-foreground text-base leading-tight"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            {teamMember?.nameHindi ?? member.nameHindi}
            {teamMember?.isAdmin && (
              <span className="ml-1.5 text-[10px] bg-primary/15 text-primary px-1.5 py-0.5 rounded-full font-semibold">
                एडमिन
              </span>
            )}
          </p>
          <p
            className="text-muted-foreground text-xs"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            {teamMember?.roleHindi ?? getRoleHindi(member.id)}
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-muted/50 rounded-xl p-2.5 text-center">
          <p
            className="text-[10px] text-muted-foreground mb-0.5"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            साप्ताहिक
          </p>
          <p className="text-sm font-bold text-primary">
            {formatIndianNumber(Number(member.weeklyCount))}
          </p>
        </div>
        <div className="bg-muted/50 rounded-xl p-2.5 text-center">
          <p
            className="text-[10px] text-muted-foreground mb-0.5"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            मासिक
          </p>
          <p className="text-sm font-bold text-primary">
            {formatIndianNumber(Number(member.monthlyCount))}
          </p>
        </div>
        <div className="bg-secondary/40 rounded-xl p-2.5 text-center">
          <p
            className="text-[10px] text-muted-foreground mb-0.5"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            कुल जाप
          </p>
          <p className="text-sm font-bold text-foreground">
            {formatIndianNumber(Number(member.allTimeCount))}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Full History Entry Row ───────────────────────────────────────────────────

function HistoryEntryRow({
  entry,
  index,
}: { entry: ManualEntryLog; index: number }) {
  const isPositive = entry.diff > 0n;
  const memberName = getMemberHindiName(entry.memberId);
  const oldCount = formatIndianNumber(Number(entry.oldCount));
  const newCount = formatIndianNumber(Number(entry.newCount));
  const diffAbs = formatIndianNumber(
    Number(entry.diff > 0n ? entry.diff : -entry.diff),
  );
  const timeStr = formatTimestamp(entry.timestamp);

  return (
    <div
      className="bg-card rounded-2xl border border-border overflow-hidden shadow-warm"
      data-ocid={`admin.history_entry.item.${index + 1}`}
    >
      {/* Coloured top stripe */}
      <div
        className={[
          "h-1 w-full",
          isPositive ? "bg-primary/60" : "bg-destructive/50",
        ].join(" ")}
      />

      <div className="px-4 py-3 flex items-start gap-3">
        {/* Direction badge */}
        <div
          className={[
            "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-base mt-0.5",
            isPositive
              ? "bg-primary/15 text-primary"
              : "bg-destructive/10 text-destructive",
          ].join(" ")}
          aria-label={isPositive ? "संख्या बढ़ाई" : "संख्या घटाई"}
        >
          {isPositive ? "↑" : "↓"}
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Who + what action */}
          <p
            className="text-sm font-bold text-foreground leading-snug"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            <span className="text-primary">{memberName}</span>
            {" ने संख्या बदली"}
          </p>

          {/* Before → After */}
          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
            <span className="text-xs bg-muted/70 text-muted-foreground px-2 py-0.5 rounded-lg font-mono">
              पुरानी: {oldCount}
            </span>
            <span className="text-muted-foreground text-xs">→</span>
            <span className="text-xs bg-muted/70 text-foreground px-2 py-0.5 rounded-lg font-mono font-semibold">
              नई: {newCount}
            </span>
          </div>

          {/* Diff highlight + timestamp */}
          <div className="flex items-center justify-between mt-1.5 flex-wrap gap-1">
            <span
              className={[
                "text-xs font-bold px-2.5 py-0.5 rounded-full",
                isPositive
                  ? "bg-primary/15 text-primary"
                  : "bg-destructive/10 text-destructive",
              ].join(" ")}
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              {isPositive ? "↑ बढ़ाया" : "↓ घटाया"} {isPositive ? "+" : "-"}
              {diffAbs}
            </span>
            <span
              className="text-[11px] text-muted-foreground"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              🕐 {timeStr}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

interface AdminDashboardPageProps {
  isAdmin: boolean;
}

export default function AdminDashboardPage({
  isAdmin,
}: AdminDashboardPageProps) {
  const { actor, isFetching } = useActor<Backend>(createActor);

  const { data: membersStats, isLoading: loadingMembers } = useQuery<
    MemberInfo[]
  >({
    queryKey: ["adminMembersStats"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMembersWithStats();
    },
    enabled: !!actor && !isFetching && isAdmin,
    refetchInterval: 10_000,
  });

  const { data: manualEntries, isLoading: loadingEntries } = useQuery<
    ManualEntryLog[]
  >({
    queryKey: ["adminManualEntries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getManualEntries();
    },
    enabled: !!actor && !isFetching && isAdmin,
    refetchInterval: 10_000,
  });

  if (!isAdmin) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-4 px-6"
        data-ocid="admin.access_denied"
      >
        <div className="text-4xl">🔒</div>
        <p
          className="text-center text-foreground text-lg font-semibold"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          यह पेज केवल एडमिन के लिए है।
        </p>
        <p
          className="text-center text-muted-foreground text-sm"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          केवल अमित इस पेज को देख सकते हैं।
        </p>
      </div>
    );
  }

  // Sort all entries newest-first (most recent change at top)
  const sortedHistory = manualEntries
    ? [...manualEntries].sort((a, b) => (b.timestamp > a.timestamp ? 1 : -1))
    : [];

  return (
    <div className="flex flex-col h-full overflow-y-auto bg-background">
      {/* Page header */}
      <div className="bg-card border-b border-border px-4 py-4 flex-shrink-0">
        <h1
          className="text-xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-devanagari)" }}
          data-ocid="admin.page_header"
        >
          📊 एडमिन डैशबोर्ड
        </h1>
        <p
          className="text-xs text-muted-foreground mt-0.5"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          टीम की पूरी प्रगति एक नज़र में
        </p>
      </div>

      <div className="flex flex-col gap-5 p-4">
        {/* ── Full Manual Entry History ─────────────────────────────── */}
        <section data-ocid="admin.history_section">
          <div className="flex items-center justify-between mb-3">
            <h2
              className="text-sm font-bold text-muted-foreground uppercase tracking-wide"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              📋 संख्या बदलाव का पूरा इतिहास
            </h2>
            {!loadingEntries && sortedHistory.length > 0 && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">
                {sortedHistory.length} बदलाव
              </span>
            )}
          </div>

          {loadingEntries ? (
            <div
              className="flex flex-col gap-2"
              data-ocid="admin.history.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl h-20 animate-pulse border border-border"
                />
              ))}
            </div>
          ) : sortedHistory.length > 0 ? (
            <div className="flex flex-col gap-2" data-ocid="admin.history_list">
              {sortedHistory.map((entry, i) => (
                <HistoryEntryRow
                  key={`${entry.memberId}-${entry.timestamp}`}
                  entry={entry}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div
              className="bg-card rounded-2xl p-6 text-center border border-border"
              data-ocid="admin.history.empty_state"
            >
              <p className="text-2xl mb-2">📭</p>
              <p
                className="text-muted-foreground text-sm"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                अभी तक कोई मैन्युअल बदलाव नहीं हुआ।
              </p>
              <p
                className="text-muted-foreground text-xs mt-1"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                जब कोई सदस्य संख्या बदलेगा, यहाँ दिखेगा।
              </p>
            </div>
          )}
        </section>

        {/* ── Member Stats Grid ─────────────────────────────────────── */}
        <section data-ocid="admin.members_section">
          <h2
            className="text-sm font-bold text-muted-foreground uppercase tracking-wide mb-3"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            👥 सदस्य आँकड़े
          </h2>

          {loadingMembers ? (
            <div
              className="grid grid-cols-1 gap-3"
              data-ocid="admin.members.loading_state"
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl h-28 animate-pulse border border-border"
                />
              ))}
            </div>
          ) : membersStats && membersStats.length > 0 ? (
            <div
              className="grid grid-cols-1 gap-3"
              data-ocid="admin.members_list"
            >
              {membersStats.map((member) => (
                <MemberStatCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div
              className="bg-card rounded-2xl p-6 text-center border border-border"
              data-ocid="admin.members.empty_state"
            >
              <p
                className="text-muted-foreground text-sm"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                कोई डेटा उपलब्ध नहीं है।
              </p>
            </div>
          )}
        </section>

        {/* Bottom padding */}
        <div className="h-4" />
      </div>
    </div>
  );
}
