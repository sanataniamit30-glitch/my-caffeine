import { type Backend, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

interface UseJapaCounterOptions {
  memberId: string;
  initialCount?: number;
  initialAutoSpeed?: number;
}

function getStorageKey(memberId: string) {
  return `shri-radha-count-${memberId}`;
}

function loadPersistedCount(memberId: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(getStorageKey(memberId));
    if (raw !== null) {
      const parsed = Number.parseInt(raw, 10);
      if (!Number.isNaN(parsed) && parsed >= 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function savePersistedCount(memberId: string, count: number) {
  try {
    localStorage.setItem(getStorageKey(memberId), String(count));
  } catch {
    // ignore storage errors
  }
}

export function useJapaCounter({
  memberId,
  initialCount = 0,
  initialAutoSpeed = 1,
}: UseJapaCounterOptions) {
  const { actor, isFetching } = useActor<Backend>(createActor);
  const queryClient = useQueryClient();

  // Load from localStorage on mount so count survives tab navigation
  const [count, setCountLocal] = useState(() =>
    loadPersistedCount(memberId, initialCount),
  );
  const [isAutoMode, setIsAutoMode] = useState(false);
  const [autoSpeed, setAutoSpeed] = useState(initialAutoSpeed);
  const [isAnimating, setIsAnimating] = useState(false);
  const [pendingSync, setPendingSync] = useState(0);
  const autoIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep a ref of current count for flushSync
  const countRef = useRef(count);
  useEffect(() => {
    countRef.current = count;
  }, [count]);

  // Invalidate all leaderboard tab variants so any active tab refetches
  const updateLeaderboardCache = useCallback(
    (_newCount: number) => {
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
    [queryClient],
  );

  // Write count to backend
  const writeToBackend = useCallback(
    async (newCount: number) => {
      if (actor && !isFetching) {
        try {
          await (
            actor as unknown as {
              setJapa: (id: string, n: bigint) => Promise<void>;
            }
          ).setJapa(memberId, BigInt(newCount));
          setPendingSync(0);
          updateLeaderboardCache(newCount);
        } catch {
          // silently retry on next sync
        }
      }
    },
    [actor, isFetching, memberId, updateLeaderboardCache],
  );

  // Debounced backend sync — 300ms
  const scheduleSync = useCallback(
    (newCount: number) => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(() => {
        writeToBackend(newCount);
      }, 300);
    },
    [writeToBackend],
  );

  // Flush any pending sync immediately (called on tab switch to leaderboard)
  const flushSync = useCallback(() => {
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    writeToBackend(countRef.current);
  }, [writeToBackend]);

  const triggerAnimation = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 280);
  }, []);

  const increment = useCallback(
    (amount = 1) => {
      setCountLocal((prev) => {
        const next = prev + amount;
        savePersistedCount(memberId, next);
        scheduleSync(next);
        return next;
      });
      setPendingSync((p) => p + amount);
      triggerAnimation();
    },
    [memberId, scheduleSync, triggerAnimation],
  );

  const setCountManual = useCallback(
    async (newCount: number) => {
      setCountLocal(newCount);
      savePersistedCount(memberId, newCount);
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      await writeToBackend(newCount);
    },
    [memberId, writeToBackend],
  );

  const reset = useCallback(async () => {
    setCountLocal(0);
    savePersistedCount(memberId, 0);
    setIsAutoMode(false);
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    await writeToBackend(0);
  }, [memberId, writeToBackend]);

  // Auto-mode interval
  useEffect(() => {
    if (isAutoMode) {
      const ms = Math.max(100, Math.round(1000 / autoSpeed));
      autoIntervalRef.current = setInterval(() => {
        increment(1);
      }, ms);
    } else {
      if (autoIntervalRef.current) clearInterval(autoIntervalRef.current);
    }
    return () => {
      if (autoIntervalRef.current) clearInterval(autoIntervalRef.current);
    };
  }, [isAutoMode, autoSpeed, increment]);

  // Keep a ref to writeToBackend for cleanup (avoids stale closure)
  const writeToBackendRef = useRef(writeToBackend);
  useEffect(() => {
    writeToBackendRef.current = writeToBackend;
  }, [writeToBackend]);

  // Cleanup on unmount — flush pending sync before leaving
  useEffect(() => {
    return () => {
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
        writeToBackendRef.current(countRef.current);
      }
      if (autoIntervalRef.current) clearInterval(autoIntervalRef.current);
    };
  }, []);

  return {
    count,
    isAutoMode,
    autoSpeed,
    isAnimating,
    pendingSync,
    increment,
    setCountManual,
    reset,
    setIsAutoMode,
    setAutoSpeed,
    flushSync,
  };
}
