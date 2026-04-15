import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  type LeaderboardTab,
  useLeaderboard,
  useRefreshLeaderboard,
} from "@/hooks/useLeaderboard";
import type { LeaderboardEntryWithStats } from "@/hooks/useLeaderboard";
import { useMilestoneAlert } from "@/hooks/useMilestoneAlert";
import { formatIndianNumber } from "@/types";
import { Crown, Medal, RefreshCw, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Tab config ──────────────────────────────────────────────────────────────

interface TabConfig {
  key: LeaderboardTab;
  label: string;
  note: string;
}

const TABS: TabConfig[] = [
  {
    key: "alltime",
    label: "सर्वकालिक",
    note: "अब तक का कुल जाप",
  },
  {
    key: "weekly",
    label: "साप्ताहिक",
    note: "यह सप्ताह का प्रदर्शन (सोम–रवि)",
  },
  {
    key: "monthly",
    label: "मासिक",
    note: "इस महीने का प्रदर्शन",
  },
];

// ─── Rank Medal ──────────────────────────────────────────────────────────────

function RankMedal({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <div className="flex flex-col items-center gap-0.5">
        <Crown
          size={20}
          className="text-amber-500 drop-shadow-sm"
          fill="currentColor"
        />
        <div
          className="w-7 h-7 rounded-full rank-gold flex items-center justify-center text-sm font-bold shadow-warm"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          1
        </div>
      </div>
    );
  if (rank === 2)
    return (
      <div className="flex flex-col items-center gap-0.5">
        <Star
          size={16}
          className="text-foreground/40 drop-shadow-sm"
          fill="currentColor"
        />
        <div
          className="w-7 h-7 rounded-full rank-silver flex items-center justify-center text-sm font-bold"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          2
        </div>
      </div>
    );
  if (rank === 3)
    return (
      <div className="flex flex-col items-center gap-0.5">
        <Medal size={16} className="text-orange-700 drop-shadow-sm" />
        <div
          className="w-7 h-7 rounded-full rank-bronze flex items-center justify-center text-sm font-bold"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          3
        </div>
      </div>
    );
  return (
    <div
      className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground mt-5"
      style={{ fontFamily: "var(--font-devanagari)" }}
    >
      {rank}
    </div>
  );
}

// ─── Card gradient per rank ───────────────────────────────────────────────────

function cardStyle(rank: number): string {
  if (rank === 1)
    return "bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 border-2 border-amber-300/60 shadow-warm";
  if (rank === 2)
    return "bg-gradient-to-r from-muted/60 via-muted/40 to-muted/60 border-2 border-border";
  if (rank === 3)
    return "bg-gradient-to-r from-orange-50 via-amber-50 to-orange-100 border-2 border-orange-300/40";
  return "bg-card border border-border";
}

// ─── Progress bar ────────────────────────────────────────────────────────────

function ProgressBar({
  value,
  max,
  rank,
}: { value: number; max: number; rank: number }) {
  const pct = max > 0 ? Math.max(4, Math.round((value / max) * 100)) : 4;
  const barColor =
    rank === 1
      ? "bg-gradient-to-r from-amber-400 to-orange-500"
      : rank === 2
        ? "bg-gradient-to-r from-muted/70 to-muted/50"
        : rank === 3
          ? "bg-gradient-to-r from-orange-400 to-amber-500"
          : "bg-primary/50";

  return (
    <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden mt-1.5">
      <motion.div
        className={`h-full rounded-full ${barColor}`}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      />
    </div>
  );
}

// ─── Spiritual Avatar ─────────────────────────────────────────────────────────

const AVATAR_COLORS = [
  "from-amber-400 to-orange-500",
  "from-orange-400 to-red-400",
  "from-yellow-400 to-amber-500",
  "from-rose-400 to-orange-400",
  "from-amber-500 to-yellow-400",
];

function SpiritualAvatar({
  nameHindi,
  rank,
  memberIndex,
  isFirst,
}: {
  nameHindi: string;
  rank: number;
  memberIndex: number;
  isFirst: boolean;
}) {
  const gradient = AVATAR_COLORS[memberIndex % AVATAR_COLORS.length];
  const borderClass = isFirst
    ? "border-amber-400/60"
    : rank === 2
      ? "border-border"
      : rank === 3
        ? "border-orange-300"
        : "border-border";

  return (
    <div
      className={[
        "w-12 h-12 rounded-full border-2 flex-shrink-0 mt-0.5 overflow-hidden",
        borderClass,
      ].join(" ")}
    >
      <div
        className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
      >
        <span
          className="text-white text-lg font-bold drop-shadow-sm select-none"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          {nameHindi.charAt(0)}
        </span>
      </div>
    </div>
  );
}

// ─── Member Card ──────────────────────────────────────────────────────────────

function MemberCard({
  entry,
  index,
  maxCount,
}: {
  entry: LeaderboardEntryWithStats;
  index: number;
  maxCount: number;
}) {
  const isFirst = entry.rank === 1;

  return (
    <motion.div
      layout
      layoutId={`${entry.id}-card`}
      data-ocid={`leaderboard.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl transition-smooth ${cardStyle(entry.rank)}`}
    >
      {/* Rank medal column */}
      <div className="flex-shrink-0 w-9 flex justify-center pt-0.5">
        <RankMedal rank={entry.rank} />
      </div>

      {/* Spiritual Avatar */}
      <SpiritualAvatar
        nameHindi={entry.nameHindi}
        rank={entry.rank}
        memberIndex={index}
        isFirst={isFirst}
      />

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`font-bold text-base truncate ${isFirst ? "text-amber-800" : "text-foreground"}`}
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            {entry.nameHindi}
          </span>
          {entry.isAdmin && (
            <span
              className="text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full font-semibold shrink-0 border border-primary/20"
              style={{ fontFamily: "var(--font-devanagari)" }}
              data-ocid="leaderboard.admin_badge"
            >
              एडमिन
            </span>
          )}
        </div>
        <p
          className="text-xs text-muted-foreground mt-0.5"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          {entry.roleHindi}
        </p>
        <ProgressBar
          value={entry.totalCount}
          max={maxCount}
          rank={entry.rank}
        />
      </div>

      {/* Japa count column */}
      <div className="flex flex-col items-end flex-shrink-0 min-w-0">
        <span
          className={`text-xl font-bold leading-tight ${
            isFirst
              ? "text-amber-700"
              : entry.rank === 2
                ? "text-foreground/60"
                : entry.rank === 3
                  ? "text-orange-700"
                  : "text-foreground/80"
          }`}
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          {entry.totalCount}
        </span>
        <span className="text-xs text-muted-foreground mt-0.5 whitespace-nowrap">
          {formatIndianNumber(entry.totalCount)}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Tab Selector ─────────────────────────────────────────────────────────────

function TabSelector({
  active,
  onChange,
}: {
  active: LeaderboardTab;
  onChange: (tab: LeaderboardTab) => void;
}) {
  return (
    <div
      className="flex rounded-xl border border-primary/30 overflow-hidden bg-primary/5"
      data-ocid="leaderboard.tab_selector"
      role="tablist"
      aria-label="लीडरबोर्ड प्रकार"
    >
      {TABS.map((tab) => {
        const isActive = active === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-ocid={`leaderboard.tab.${tab.key}`}
            onClick={() => onChange(tab.key)}
            className={[
              "flex-1 py-2 px-1 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-primary/70 hover:bg-primary/10 hover:text-primary",
            ].join(" ")}
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>("alltime");
  const {
    data: entries,
    isLoading,
    isError,
    dataUpdatedAt,
  } = useLeaderboard(activeTab);
  const refresh = useRefreshLeaderboard();

  // Voice milestone alerts for rank-2 and rank-3 members
  useMilestoneAlert(entries);

  const totalJapa = entries?.reduce((sum, e) => sum + e.totalCount, 0) ?? 0;
  const maxCount = entries?.[0]?.totalCount ?? 1;

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString("hi-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const currentTabNote = TABS.find((t) => t.key === activeTab)?.note ?? "";

  return (
    <div className="flex flex-col min-h-full" data-ocid="leaderboard.page">
      {/* ── Header ── */}
      <div className="bg-card border-b border-border px-5 pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-2xl font-bold text-foreground text-devanagari-heading"
              data-ocid="leaderboard.section"
            >
              सनातनी टीम रैंकिंग 🏆
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-sm text-muted-foreground mt-0.5"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              श्री राधा नाम सुमिरन
            </motion.p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={refresh}
            data-ocid="leaderboard.refresh_button"
            className="text-muted-foreground hover:text-primary transition-smooth mt-0.5"
            aria-label="रिफ्रेश करें"
          >
            <RefreshCw size={18} />
          </Button>
        </div>

        {/* Tab selector */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="mt-3"
        >
          <TabSelector active={activeTab} onChange={setActiveTab} />
        </motion.div>

        {/* Tab note */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="mt-2 text-xs text-primary/70 text-center font-medium"
            style={{ fontFamily: "var(--font-devanagari)" }}
            data-ocid="leaderboard.tab_note"
          >
            🌸 {currentTabNote}
          </motion.p>
        </AnimatePresence>

        {/* Team total banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-3 flex items-center gap-3 bg-gradient-to-r from-primary/8 to-secondary/20 rounded-xl px-4 py-3 border border-primary/15"
          data-ocid="leaderboard.total_panel"
        >
          <div className="text-2xl">🙏</div>
          <div className="flex-1 min-w-0">
            <p
              className="text-xs text-muted-foreground"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              {activeTab === "weekly"
                ? "इस सप्ताह का कुल जाप"
                : activeTab === "monthly"
                  ? "इस महीने का कुल जाप"
                  : "टीम का कुल जाप"}
            </p>
            <p
              className="text-xl font-bold text-primary leading-tight"
              style={{ fontFamily: "var(--font-devanagari)" }}
              data-ocid="leaderboard.total_count"
            >
              {totalJapa}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-sm font-semibold text-foreground/70">
              {formatIndianNumber(totalJapa)}
            </p>
            {lastUpdated && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {lastUpdated}
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {/* ── List ── */}
      <div className="flex-1 bg-background px-4 py-4 overflow-y-auto">
        {isLoading ? (
          <div
            className="flex flex-col gap-3"
            data-ocid="leaderboard.loading_state"
          >
            {[1, 2, 3, 4, 5].map((k) => (
              <Skeleton key={k} className="h-20 w-full rounded-2xl" />
            ))}
          </div>
        ) : isError ? (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="leaderboard.error_state"
          >
            <p className="text-3xl mb-2">⚠️</p>
            <p
              className="text-base"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              डेटा लोड नहीं हो सका
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={refresh}
              className="mt-3"
              data-ocid="leaderboard.retry_button"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              पुनः प्रयास करें
            </Button>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <div className="flex flex-col gap-3">
              {entries?.map((entry, i) => (
                <MemberCard
                  key={`${entry.id}-${activeTab}`}
                  entry={entry}
                  index={i}
                  maxCount={maxCount}
                />
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>

      {/* ── Inspirational footer ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="px-4 py-4 bg-card border-t border-border text-center"
      >
        <p
          className="text-base font-semibold text-primary"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          🌸 राधे राधे — हर नाम में शक्ति है 🌸
        </p>
        <p
          className="text-xs text-muted-foreground mt-1"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          5 सेकंड में स्वतः ताज़ा होता है
        </p>
      </motion.div>
    </div>
  );
}
