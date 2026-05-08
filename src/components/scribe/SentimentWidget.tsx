import { Download, FileJson } from "lucide-react";
import { topics, tagCloud } from "@/lib/mockData";
import { exportCSV, exportJSON } from "./exportUtils";

export function SentimentWidget() {
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Sentiment Heatmap</h2>
          <p className="text-sm text-muted-foreground">Tech news topics scored from -1 to +1</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportCSV(topics, "sentiment.csv")}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium hover:bg-muted"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button
            onClick={() => exportJSON(topics, "sentiment.json")}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium hover:bg-muted"
          >
            <FileJson className="h-3.5 w-3.5" /> JSON
          </button>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((t) => {
          const positive = t.score >= 0;
          const intensity = Math.min(1, Math.abs(t.score));
          const bg = positive
            ? `color-mix(in oklab, var(--success) ${intensity * 18}%, var(--card))`
            : `color-mix(in oklab, var(--danger) ${intensity * 18}%, var(--card))`;
          const ring = positive ? "var(--success)" : "var(--danger)";
          const shadow = positive ? "var(--shadow-success)" : "var(--shadow-danger)";
          return (
            <div
              key={t.id}
              className="rounded-lg border p-4 transition-transform hover:-translate-y-0.5"
              style={{ background: bg, borderColor: ring, boxShadow: shadow }}
            >
              <div className="text-sm font-medium">{t.topic}</div>
              <div className="mt-2 flex items-baseline justify-between">
                <span
                  className={`text-2xl font-bold tabular-nums ${
                    positive ? "text-success" : "text-danger"
                  }`}
                >
                  {t.score > 0 ? "+" : ""}
                  {t.score.toFixed(2)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {t.mentions.toLocaleString()} mentions
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-lg border border-border bg-background p-4">
        <div className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
          Trending vocabulary
        </div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
          {tagCloud.map((t) => (
            <span
              key={t.tag}
              className="font-semibold text-foreground transition-colors hover:text-primary"
              style={{
                fontSize: `${0.75 + (t.weight / 100) * 1.4}rem`,
                opacity: 0.45 + (t.weight / 100) * 0.55,
              }}
            >
              #{t.tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}