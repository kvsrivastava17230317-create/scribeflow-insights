import { ChevronDown, ChevronUp, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { initialLogs, scrapers } from "@/lib/mockData";

const samples = [
  "[INFO] Scraper-01: 200 OK - 32 items fetched from amazon.com",
  "[INFO] Scraper-02: 200 OK - 51 items fetched from newegg.com",
  "[INFO] Scraper-04: 200 OK - 92 jobs scraped from linkedin",
  "[WARN] Scraper-03: 429 throttled, sleeping 15s",
  "[INFO] Sentiment-Engine: scored 412 mentions",
  "[ERROR] Scraper-05: TimeoutError after 30000ms",
  "[INFO] Pipeline: flushed 1,204 records to warehouse",
  "[INFO] Cache: invalidated 18 keys (gpu/*)",
];

const colorFor = (line: string) => {
  if (line.includes("[ERROR]")) return "text-danger";
  if (line.includes("[WARN]")) return "text-warning";
  if (line.includes("[INFO]")) return "text-success";
  return "text-muted-foreground";
};

export function DevConsole() {
  const [open, setOpen] = useState(true);
  const [logs, setLogs] = useState<string[]>(initialLogs);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setLogs((l) => {
        const next = [...l, samples[Math.floor(Math.random() * samples.length)]];
        return next.slice(-80);
      });
    }, 1800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [logs, open]);

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-foreground text-background shadow-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm"
      >
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-success" />
          <span className="font-mono text-xs uppercase tracking-wider">
            Developer Console · {scrapers.length} scrapers
          </span>
          <span className="ml-2 flex items-center gap-1 font-mono text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
            live
          </span>
        </div>
        {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
      </button>
      {open && (
        <div
          ref={scrollRef}
          className="max-h-56 overflow-y-auto border-t border-background/10 bg-foreground px-4 py-3 font-mono text-xs leading-relaxed"
        >
          {logs.map((l, i) => (
            <div key={i} className={colorFor(l)}>
              <span className="mr-2 text-background/40">
                {new Date().toLocaleTimeString()}
              </span>
              {l}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}