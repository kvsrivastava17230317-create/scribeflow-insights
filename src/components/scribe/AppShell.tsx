import { Link, useRouterState } from "@tanstack/react-router";
import { Globe2, LineChart, MapPin, Activity, Search, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { totalRecords } from "@/lib/mockData";

const navItems = [
  { to: "/", label: "Global Insights", icon: Globe2 },
  { to: "/price-tracker", label: "Price Tracker", icon: LineChart },
  { to: "/sentiment-map", label: "Sentiment Map", icon: MapPin },
  { to: "/scraper-health", label: "Scraper Health", icon: Activity },
] as const;

function Ticker() {
  const [n, setN] = useState(totalRecords);
  useEffect(() => {
    const t = setInterval(() => setN((v) => v + Math.floor(Math.random() * 40 + 5)), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
      </span>
      <span className="text-muted-foreground">Records scraped</span>
      <span className="font-mono font-semibold tabular-nums text-foreground">
        {n.toLocaleString()}
      </span>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card/60 backdrop-blur md:flex">
        <div className="flex items-center gap-2 px-5 py-5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg text-primary-foreground"
            style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
          >
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-semibold leading-none">ScribeFlow</div>
            <div className="text-xs text-muted-foreground">Scraper Intelligence Hub</div>
          </div>
        </div>
        <nav className="mt-2 flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto px-5 pb-5 text-xs text-muted-foreground">
          v1.0 · 5 active scrapers
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur md:px-8">
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Global search across products, topics, jobs..."
              className="h-10 w-full rounded-md border border-border bg-card pl-9 pr-3 text-sm outline-none transition-shadow focus:border-primary focus:shadow-[var(--shadow-glow)]"
            />
          </div>
          <Ticker />
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}