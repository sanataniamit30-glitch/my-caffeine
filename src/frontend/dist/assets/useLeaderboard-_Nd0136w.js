import { b as useActor, d as useQuery, e as useQueryClient, g as createActor, T as TEAM_MEMBERS } from "./index-DpPyyYJT.js";
import { u as useMutation } from "./useMutation-BnktPlMU.js";
function buildLeaderboardWithStats(rawMembers, tab = "alltime") {
  const entries = TEAM_MEMBERS.map((member) => {
    const raw = rawMembers.find((r) => r.id === member.id);
    const nameHindi = (raw == null ? void 0 : raw.nameHindi) || member.nameHindi;
    const nameEnglish = (raw == null ? void 0 : raw.nameEnglish) || member.nameEnglish;
    const allTimeCount = raw ? Number(raw.allTimeCount ?? raw.japaCount ?? raw.totalCount ?? 0) : 0;
    const weeklyCount = raw ? Number(raw.weeklyCount ?? 0) : 0;
    const monthlyCount = raw ? Number(raw.monthlyCount ?? 0) : 0;
    const weeklyRank = raw ? Number(raw.weeklyRank ?? 0) : 0;
    const monthlyRank = raw ? Number(raw.monthlyRank ?? 0) : 0;
    const tabCount = tab === "weekly" ? weeklyCount : tab === "monthly" ? monthlyCount : allTimeCount;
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
      rank: 0
    };
  });
  entries.sort((a, b) => b.totalCount - a.totalCount);
  entries.forEach((entry, i) => {
    entry.rank = i + 1;
  });
  return entries;
}
function useLeaderboard(tab = "alltime") {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leaderboard", tab],
    queryFn: async () => {
      var _a;
      if (!actor) return buildLeaderboardWithStats([], tab);
      try {
        let raw;
        try {
          raw = await ((_a = actor.getAllMembersWithStats) == null ? void 0 : _a.call(actor));
          if (!raw) throw new Error("method missing");
        } catch {
          raw = await actor.getAllMembers();
        }
        return buildLeaderboardWithStats(raw, tab);
      } catch {
        return buildLeaderboardWithStats([], tab);
      }
    },
    enabled: !isFetching,
    refetchInterval: 5e3,
    staleTime: 3e3
  });
}
function useRefreshLeaderboard() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ["leaderboard"] });
}
function useSetMemberName() {
  const { actor, isFetching } = useActor(createActor);
  const client = useQueryClient();
  return useMutation({
    mutationFn: async ({ memberId, nameHindi, nameEnglish }) => {
      if (!actor || isFetching) throw new Error("Actor not ready");
      return actor.setMemberName(memberId, nameHindi, nameEnglish);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["leaderboard"] });
    }
  });
}
export {
  useRefreshLeaderboard as a,
  useSetMemberName as b,
  useLeaderboard as u
};
