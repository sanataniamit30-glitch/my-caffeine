import {
  Bell,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Trophy,
} from "lucide-react";

export type TabName = "counter" | "leaderboard" | "settings" | "admin" | "chat";

interface BottomNavProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
  isAdmin?: boolean;
}

const BASE_TABS: {
  id: TabName;
  icon: React.FC<{ size?: number; strokeWidth?: number }>;
  label: string;
  adminOnly?: boolean;
}[] = [
  { id: "counter", icon: Bell, label: "काउंटर" },
  { id: "leaderboard", icon: Trophy, label: "लीडरबोर्ड" },
  { id: "chat", icon: MessageSquare, label: "गपशप" },
  { id: "settings", icon: Settings, label: "सेटिंग्स" },
  { id: "admin", icon: LayoutDashboard, label: "एडमिन", adminOnly: true },
];

export function BottomNav({
  activeTab,
  onTabChange,
  isAdmin = false,
}: BottomNavProps) {
  const visibleTabs = BASE_TABS.filter((tab) => !tab.adminOnly || isAdmin);

  return (
    <nav
      className="flex items-stretch bg-card border-t border-border shadow-warm"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="मुख्य नेविगेशन"
    >
      {visibleTabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            type="button"
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            data-ocid={`nav.${tab.id}.tab`}
            className={[
              "flex-1 flex flex-col items-center justify-center gap-1 py-2.5 px-1 transition-smooth",
              "relative select-none outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "nav-tab-active"
                : "nav-tab-inactive hover:text-primary/70",
            ].join(" ")}
            aria-label={tab.label}
            aria-current={isActive ? "page" : undefined}
          >
            {/* Active indicator bar */}
            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary" />
            )}

            {/* Icon with saffron circle when active */}
            <span
              className={[
                "flex items-center justify-center w-8 h-8 rounded-full transition-smooth",
                isActive ? "bg-primary/10" : "",
              ].join(" ")}
            >
              <tab.icon
                size={isActive ? 20 : 18}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
            </span>

            {/* Hindi label */}
            <span
              className="text-[10px] font-medium leading-none"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
