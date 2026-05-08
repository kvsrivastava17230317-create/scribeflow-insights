import { Download, FileJson, MapPin } from "lucide-react";
import { jobZones } from "@/lib/mockData";
import { exportCSV, exportJSON } from "./exportUtils";

// Equirectangular projection on a 0..100 grid
const project = (lat: number, lng: number) => ({
  x: ((lng + 180) / 360) * 100,
  y: ((90 - lat) / 180) * 100,
});

export function JobMapWidget() {
  const max = Math.max(...jobZones.map((z) => z.count));
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Geospatial Job Map</h2>
          <p className="text-sm text-muted-foreground">
            Software engineering postings by city · last 24h
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportCSV(jobZones, "jobs.csv")}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium hover:bg-muted"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button
            onClick={() => exportJSON(jobZones, "jobs.json")}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium hover:bg-muted"
          >
            <FileJson className="h-3.5 w-3.5" /> JSON
          </button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div
          className="relative aspect-[2/1] overflow-hidden rounded-lg border border-border"
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in oklab, var(--primary) 8%, var(--background)) 0%, var(--background) 70%)",
          }}
        >
          {/* faux grid */}
          <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden>
            <defs>
              <pattern id="grid" width="5%" height="10%" patternUnits="userSpaceOnUse">
                <path d="M0 0 L0 100 M0 0 L100 0" stroke="var(--border)" strokeWidth="0.5" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          {jobZones.map((z) => {
            const { x, y } = project(z.lat, z.lng);
            const size = 10 + (z.count / max) * 32;
            return (
              <div
                key={z.id}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div
                  className="rounded-full"
                  style={{
                    width: size,
                    height: size,
                    background: "color-mix(in oklab, var(--primary) 35%, transparent)",
                    border: "2px solid var(--primary)",
                    boxShadow: "var(--shadow-glow)",
                  }}
                />
                <div className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-0.5 text-[10px] font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
                  {z.city} · {z.count.toLocaleString()}
                </div>
              </div>
            );
          })}
          <div className="absolute bottom-2 left-3 text-[10px] uppercase tracking-wider text-muted-foreground">
            Map preview · connect Mapbox for live tiles
          </div>
        </div>

        <div className="rounded-lg border border-border">
          <div className="border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Hot zones
          </div>
          <ul className="divide-y divide-border">
            {[...jobZones]
              .sort((a, b) => b.count - a.count)
              .map((z) => {
                const positive = z.delta >= 0;
                return (
                  <li key={z.id} className="flex items-center gap-3 px-3 py-2.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">
                        {z.city}
                        <span className="ml-1 text-xs text-muted-foreground">{z.country}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {z.count.toLocaleString()} postings
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        positive ? "text-success" : "text-danger"
                      }`}
                    >
                      {positive ? "+" : ""}
                      {z.delta.toFixed(1)}%
                    </span>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>
    </section>
  );
}