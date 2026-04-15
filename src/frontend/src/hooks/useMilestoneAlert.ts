import type { LeaderboardEntryWithStats } from "@/hooks/useLeaderboard";
import { useEffect, useRef } from "react";

/**
 * Fires a SpeechSynthesis voice alert when rank-2 or rank-3 leaderboard
 * members reach a new 1000-multiple milestone.
 *
 * Alert text (Hindi): "{name} ne {count} jaap poore kiye! {rank1Name} aage hain, mehnat karo!"
 *
 * - Only fires for rank-2 and rank-3, never rank-1.
 * - Tracks announced milestones in a ref so re-renders / 5s refreshes don't re-announce.
 * - Uses Indian Hindi voice if available, otherwise the first available Hindi voice.
 */
export function useMilestoneAlert(
  entries: LeaderboardEntryWithStats[] | undefined,
) {
  // Set of already-announced milestone keys: "memberId:multipleOf1000"
  const announced = useRef<Set<string>>(new Set());
  // Cache preferred voice to avoid re-scanning on every effect run
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  // Resolve voice once voices are loaded (async in many browsers)
  useEffect(() => {
    const resolve = () => {
      const voices = window.speechSynthesis?.getVoices() ?? [];
      // Prefer "hi-IN" voices; favour names containing "India" or "Google"
      const hindi = voices.filter((v) => v.lang.startsWith("hi"));
      voiceRef.current =
        hindi.find((v) => v.name.toLowerCase().includes("india")) ??
        hindi.find((v) => v.name.toLowerCase().includes("google")) ??
        hindi[0] ??
        null;
    };
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    resolve();
    window.speechSynthesis.addEventListener("voiceschanged", resolve);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", resolve);
    };
  }, []);

  useEffect(() => {
    if (!entries || entries.length === 0) return;
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    const rank1 = entries.find((e) => e.rank === 1);
    if (!rank1) return;

    const rank1Name = rank1.nameHindi;

    for (const entry of entries) {
      // Only alert for rank 2 and rank 3
      if (entry.rank !== 2 && entry.rank !== 3) continue;

      const count = entry.totalCount;
      if (count <= 0) continue;

      // Find the highest 1000-multiple reached by this count
      const milestone = Math.floor(count / 1000) * 1000;
      if (milestone <= 0) continue;

      const key = `${entry.id}:${milestone}`;
      if (announced.current.has(key)) continue;

      // Mark announced BEFORE speaking to avoid double-fires from rapid refreshes
      announced.current.add(key);

      const text = `${entry.nameHindi} ne ${milestone} jaap poore kiye! ${rank1Name} aage hain, mehnat karo!`;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "hi-IN";
      utterance.rate = 0.9;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      if (voiceRef.current) {
        utterance.voice = voiceRef.current;
      }

      // Cancel any ongoing speech before queuing the new alert
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);

      // Only alert one member per refresh cycle to avoid overlapping speech
      break;
    }
  }, [entries]);
}
