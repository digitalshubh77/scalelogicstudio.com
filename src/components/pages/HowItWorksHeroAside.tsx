import { DashboardPanel } from "@/components/ui/DashboardPanel";

export function HowItWorksHeroAside() {
  return (
    <DashboardPanel
      rows={[
        { icon: "✕", label: "Form fills", desc: "Cheap, plentiful, never show up", variant: "dim" },
        { icon: "✓", label: "Booked site visits", desc: "Real homeowners, ready for a visit", variant: "win" },
      ]}
      metricLabel="The number we report"
      metricValue="Cost per booked visit"
    />
  );
}
