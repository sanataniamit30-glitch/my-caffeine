import type { TabName } from "@/components/BottomNav";
import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useJapaCounter } from "@/hooks/useJapaCounter";
import { useSettings } from "@/hooks/useSettings";
import {
  loadVoiceEnabled,
  saveVoiceEnabled,
  useVoiceCounter,
} from "@/hooks/useVoiceCounter";
import { TEAM_MEMBERS } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { Suspense, lazy, useCallback, useRef, useState } from "react";

const CounterPage = lazy(() => import("@/pages/CounterPage"));
const LeaderboardPage = lazy(() => import("@/pages/LeaderboardPage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));
const AdminDashboardPage = lazy(() => import("@/pages/AdminDashboardPage"));
const ChatPage = lazy(() => import("@/pages/ChatPage"));

function PageFallback() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <Skeleton className="h-32 w-full rounded-2xl" />
      <Skeleton className="h-16 w-3/4 rounded-xl mx-auto" />
      <Skeleton className="h-24 w-full rounded-2xl" />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabName>("counter");
  const { logoImageUrl, settings } = useSettings();
  const queryClient = useQueryClient();

  const isAdmin =
    TEAM_MEMBERS.find((m) => m.id === settings.activeMemberId)?.isAdmin ??
    false;

  // Lift counter state to App level so it survives tab navigation
  const japaCounter = useJapaCounter({
    memberId: settings.activeMemberId,
    initialCount: 0,
    initialAutoSpeed: settings.autoSpeed,
  });

  // Lift voice state to App level so recognition keeps running across tabs
  const [voiceEnabled, setVoiceEnabled] = useState(loadVoiceEnabled);
  const incrementRef = useRef(japaCounter.increment);
  incrementRef.current = japaCounter.increment;

  const handleVoiceIncrement = useCallback(() => {
    incrementRef.current(1);
  }, []);

  const { isListening, isSupported: isVoiceSupported } = useVoiceCounter({
    enabled: voiceEnabled,
    onIncrement: handleVoiceIncrement,
  });

  const toggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      saveVoiceEnabled(next);
      return next;
    });
  }, []);

  const handleTabChange = useCallback(
    (tab: TabName) => {
      // When switching to leaderboard or admin, flush pending count sync immediately
      if (tab === "leaderboard" || tab === "admin") {
        japaCounter.flushSync();
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
          queryClient.invalidateQueries({ queryKey: ["adminMembersStats"] });
        }, 400);
      }
      setActiveTab(tab);
    },
    [japaCounter, queryClient],
  );

  return (
    <Layout
      logoImageUrl={logoImageUrl}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      isAdmin={isAdmin}
    >
      <Suspense fallback={<PageFallback />}>
        {activeTab === "counter" && (
          <CounterPage
            activeMemberId={settings.activeMemberId}
            hapticEnabled={settings.hapticEnabled}
            defaultAutoSpeed={settings.autoSpeed}
            soundEnabled={settings.soundEnabled}
            japaCounter={japaCounter}
            voiceEnabled={voiceEnabled}
            isListening={isListening}
            isVoiceSupported={isVoiceSupported}
            toggleVoice={toggleVoice}
          />
        )}
        {activeTab === "leaderboard" && <LeaderboardPage />}
        {activeTab === "settings" && (
          <SettingsPage
            voiceEnabled={voiceEnabled}
            isVoiceSupported={isVoiceSupported}
            toggleVoice={toggleVoice}
          />
        )}
        {activeTab === "admin" && <AdminDashboardPage isAdmin={isAdmin} />}
        {activeTab === "chat" && (
          <ChatPage activeMemberId={settings.activeMemberId} />
        )}
      </Suspense>
    </Layout>
  );
}
