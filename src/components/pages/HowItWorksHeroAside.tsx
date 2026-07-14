"use client";

import { DashboardPanel } from "@/components/ui/DashboardPanel";

export function HowItWorksHeroAside() {
  return (
    <DashboardPanel
      tag="The shift"
      rows={[
        { icon: "✕", label: "Form fills", desc: "Cheap, plentiful, never show up", variant: "dim" },
        { icon: "✓", label: "Booked site visits", desc: "Real homeowners, ready for a visit", variant: "win" },
      ]}
      metricLabel="The number we report"
      metricValue="Cost / Booked Visit"
      animated
    />
  );
}
