import { GIFT_AID_NOTE } from "@/lib/site-info";
import { cn } from "@/lib/utils";

export function GiftAidNote({ className }: { className?: string }) {
  return (
    <p className={cn("rounded-xl border px-4 py-3 text-sm leading-6", className)}>
      <strong className="font-bold">UK taxpayer?</strong> {GIFT_AID_NOTE}
    </p>
  );
}
