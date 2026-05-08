import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { PriceWidget } from "./PriceWidget";
import { SentimentWidget } from "./SentimentWidget";
import { JobMapWidget } from "./JobMapWidget";
import { DevConsole } from "./DevConsole";
import { scrapers } from "@/lib/mockData";

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${accent ?? ""}`}>{value}</div>
    </div>
  );
}

export function Dashboard({ focus }: { focus?: "price" | "sentiment" | "map" | "health" }) {
  const [refreshing, setRefreshing] = useState(false);
  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1600);
  };

  const healthy = scrapers.filter((s) => s.status === "healthy").length;
  const items = scrapers.reduce((s, x) => s + x.itemsPerHour, 0);

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {focus === "price"
              ? "Price Tracker"
              : focus === "sentiment"
              ? "Sentiment Map"
              : focus === "health"
              ? "Scraper Health"
              : "Global Insights"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Aggregated intel across e-commerce, sentiment & geospatial pipelines.
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-primary-foreground transition-transform active:scale-[.98] disabled:opacity-80"
          style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
        >
          {refreshing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          {refreshing ? "Refreshing scrapers..." : "Refresh All Scrapers"}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Active scrapers" value={`${healthy}/${scrapers.length}`} accent="text-success" />
        <Stat label="Items / hour" value={items.toLocaleString()} />
        <Stat label="Avg latency" value="284 ms" />
        <Stat label="Errors (24h)" value="12" accent="text-danger" />
      </div>

      {(!focus || focus === "price") && <PriceWidget />}
      {(!focus || focus === "sentiment") && <SentimentWidget />}
      {(!focus || focus === "map") && <JobMapWidget />}

      {focus === "health" && (
        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Scraper fleet</h2>
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Scraper</th>
                  <th className="px-3 py-2 text-right font-medium">Uptime</th>
                  <th className="px-3 py-2 text-right font-medium">Items / h</th>
                  <th className="px-3 py-2 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {scrapers.map((s) => (
                  <tr key={s.id} className="border-t border-border">
                    <td className="px-3 py-2.5 font-medium">{s.name}</td>
                    <td className="px-3 py-2.5 text-right font-mono">{s.uptime.toFixed(2)}%</td>
                    <td className="px-3 py-2.5 text-right font-mono">
                      {s.itemsPerHour.toLocaleString()}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                          s.status === "healthy"
                            ? "bg-success/15 text-success"
                            : s.status === "degraded"
                            ? "bg-warning/20 text-warning"
                            : "bg-danger/15 text-danger"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <DevConsole />
    </div>
  );
}