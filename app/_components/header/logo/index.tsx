import { HoodMark } from "@/ui/components/hood-mark";
export function Logo() {
  return (
    <span className="flex shrink-0 items-center gap-3 text-ink">
      <HoodMark className="h-14 w-12" />
      <span className="font-serif text-[25px] font-bold leading-[0.94] tracking-[-0.055em]">
        satoshi
        <br />
        dreams<span className="text-gold">.</span>
      </span>
    </span>
  );
}
