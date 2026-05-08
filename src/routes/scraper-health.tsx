import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/scribe/AppShell";
import { Dashboard } from "@/components/scribe/Dashboard";

export const Route = createFileRoute("/scraper-health")({
  head: () => ({
    meta: [
      { title: "ScribeFlow · scraper-health" },
      { name: "description", content: "ScribeFlow scraper-health view" },
    ],
  }),
  component: () => (
    <AppShell>
      <Dashboard focus="health" />
    </AppShell>
  ),
});
