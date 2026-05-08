import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/scribe/AppShell";
import { Dashboard } from "@/components/scribe/Dashboard";

export const Route = createFileRoute("/price-tracker")({
  head: () => ({
    meta: [
      { title: "ScribeFlow · price-tracker" },
      { name: "description", content: "ScribeFlow price-tracker view" },
    ],
  }),
  component: () => (
    <AppShell>
      <Dashboard focus="price" />
    </AppShell>
  ),
});
