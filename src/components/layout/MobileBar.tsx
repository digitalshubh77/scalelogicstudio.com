import { Button } from "@/components/ui/Button";

export function MobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] border-t border-line/60 bg-white/92 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_32px_rgba(11,21,36,0.1)] backdrop-blur-xl md:hidden">
      <Button bookCall className="w-full justify-center py-3.5" size="sm">
        Book a Free Call →
      </Button>
    </div>
  );
}
