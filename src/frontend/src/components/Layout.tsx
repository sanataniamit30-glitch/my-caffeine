import type { TabName } from "./BottomNav";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  logoImageUrl?: string | null;
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
  children: React.ReactNode;
  isAdmin?: boolean;
}

export function Layout({
  logoImageUrl,
  activeTab,
  onTabChange,
  children,
  isAdmin = false,
}: LayoutProps) {
  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      {/* Header — elevated card */}
      <header className="flex-none bg-card border-b border-border shadow-warm z-10">
        <div className="flex items-center justify-center gap-2 px-4 py-3">
          {/* Logo / Icon */}
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary/30 shadow-sm flex-shrink-0">
            {logoImageUrl ? (
              <img
                src={logoImageUrl}
                alt="ऐप लोगो"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary/10 text-lg">
                🙏
              </div>
            )}
          </div>

          {/* Title */}
          <div className="text-center">
            <h1
              className="text-xl font-bold text-primary leading-tight"
              style={{ fontFamily: "var(--font-devanagari)" }}
              data-ocid="app.header"
            >
              श्री राधा
            </h1>
            <p
              className="text-[10px] text-muted-foreground leading-none mt-0.5"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              श्री कृष्ण शरणम् मम्
            </p>
          </div>
        </div>
      </header>

      {/* Main content — scrollable */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        isAdmin={isAdmin}
      />
    </div>
  );
}
