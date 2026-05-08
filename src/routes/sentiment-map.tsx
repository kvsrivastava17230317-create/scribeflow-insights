import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/scribe/AppShell";
import { Dashboard } from "@/components/scribe/Dashboard";

export const Route = createFileRoute("/sentiment-map")({
  head: () => ({
    meta: [
      { title: "ScribeFlow · sentiment-map" },
      { name: "description", content: "ScribeFlow sentiment-map view" },
    ],
  }),
  component: () => (
    <AppShell>
      <Dashboard focus="sentiment" />
    </AppShell>
  ),
});
