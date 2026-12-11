import { Button } from "@/components/ui/Button";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <Button bookCall className="w-full">
        Book a free call
      </Button>
    </div>
  );
}
