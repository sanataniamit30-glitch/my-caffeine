import { type Backend, createActor } from "@/backend";
import type { LeaderboardEntry } from "@/types";
import { TEAM_MEMBERS } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type LeaderboardTab = "alltime" | "weekly" | "monthly";

interface RawMemberStats {
  id: string;
  nameHindi: string;
  nameEnglish: string;
  totalCount?: bigint;
  japaCount?: bigint;
  allTimeCount?: bigint;
  weeklyCount?: bigint;
  monthlyCount?: bigint;
  weeklyRank?: bigint;
  monthlyRank?: bigint;
  lastUpdated?: bigint;
}

export interface LeaderboardEntryWithStats extends LeaderboardEntry {
  allTimeCount: number;
  weeklyCount: number;
  monthlyCount: number;
  weeklyRank: number;
  monthlyRank: number;
}

export function buildLeaderboardWithStats(
  rawMembers: RawMemberStats[],
  tab: LeaderboardTab = "alltime",
): LeaderboardEntryWithStats[] {
  const entries: LeaderboardEntryWithStats[] = TEAM_MEMBERS.map((member) => {
    const raw = rawMembers.find((r) => r.id === member.id);
    const nameHindi = raw?.nameHindi || member.nameHindi;
    const nameEnglish = raw?.nameEnglish || member.nameEnglish;

    // allTimeCount: prefer allTimeCount, fallback to japaCount/totalCount
    const allTimeCount = raw
      ? Number(raw.allTimeCount ?? raw.japaCount ?? raw.totalCount ?? 0)
      : 0;
    const weeklyCount = raw ? Number(raw.weeklyCount ?? 0) : 0;
    const monthlyCount = raw ? Number(raw.monthlyCount ?? 0) : 0;
    const weeklyRank = raw ? Number(raw.weeklyRank ?? 0) : 0;
    const monthlyRank = raw ? Number(raw.monthlyRank ?? 0) : 0;

    // totalCount for the selected tab drives sorting & progress bars
    const tabCount =
      tab === "weekly"
        ? weeklyCount
        : tab === "monthly"
          ? monthlyCount
          : allTimeCount;

    return {
      ...member,
      nameHindi,
      nameEnglish,
      totalCount: tabCount,
      allTimeCount,
      weeklyCount,
      monthlyCount,
      weeklyRank,
      monthlyRank,
      rank: 0,
    };
  });

  entries.sort((a, b) => b.totalCount - a.totalCount);
  entries.forEach((entry, i) => {
    entry.rank = i + 1;
  });

  return entries;
}

// Legacy builder kept for backward-compat with old hook consumers
export function buildLeaderboard(
  rawMembers: RawMemberStats[],
): LeaderboardEntryWithStats[] {
  return buildLeaderboardWithStats(rawMembers, "alltime");
}

export function useLeaderboard(tab: LeaderboardTab = "alltime") {
  const { actor, isFetching } = useActor<Backend>(createActor);

  return useQuery<LeaderboardEntryWithStats[]>({
    queryKey: ["leaderboard", tab],
    queryFn: async () => {
      if (!actor) return buildLeaderboardWithStats([], tab);
      try {
        // Prefer the richer stats method; fall back gracefully to old method
        let raw: RawMemberStats[];
        try {
          raw = (await (
            actor as Backend & {
              getAllMembersWithStats?: () => Promise<RawMemberStats[]>;
            }
          ).getAllMembersWithStats?.()) as RawMemberStats[];
          if (!raw) throw new Error("method missing");
        } catch {
          raw = (await actor.getAllMembers()) as unknown as RawMemberStats[];
        }
        return buildLeaderboardWithStats(raw, tab);
      } catch {
        return buildLeaderboardWithStats([], tab);
      }
    },
    enabled: !isFetching,
    refetchInterval: 5000,
    staleTime: 3000,
  });
}

export function useRefreshLeaderboard() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ["leaderboard"] });
}

export function useSetMemberName() {
  const { actor, isFetching } = useActor<Backend>(createActor);
  const client = useQueryClient();

  return useMutation<
    boolean,
    Error,
    { memberId: string; nameHindi: string; nameEnglish: string }
  >({
    mutationFn: async ({ memberId, nameHindi, nameEnglish }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      return actor.setMemberName(memberId, nameHindi, nameEnglish);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });
}
