import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/scribe/AppShell";
import { Dashboard } from "@/components/scribe/Dashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ScribeFlow — Scraper Intelligence Hub" },
      {
        name: "description",
        content:
          "Aggregate insights across e-commerce pricing, sentiment analysis, and geospatial job-market scrapers.",
      },
      { property: "og:title", content: "ScribeFlow — Scraper Intelligence Hub" },
      {
        property: "og:description",
        content: "Real-time scraper analytics across products, sentiment and jobs.",
      },
    ],
  }),
  component: () => (
    <AppShell>
      <Dashboard />
    </AppShell>
  ),
});
