import Image from "next/image";
import { cx } from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import type { HomeVisualProps } from "./types";

export function HomeVisual({ className, image, imageClassName, kind = "image" }: HomeVisualProps) {
  if (kind === "jersey") {
    return (
      <span className={cx("grid h-full w-full place-items-center", className)}>
        <span className="relative grid h-16 w-14 place-items-center rounded-b-[18px] rounded-t-md bg-[#14314f] text-2xl font-black text-cream shadow-[inset_0_0_0_2px_rgba(255,255,255,0.35)]">
          <span className="absolute -left-3 top-2 h-7 w-5 rotate-12 rounded bg-[#14314f]" />
          <span className="absolute -right-3 top-2 h-7 w-5 -rotate-12 rounded bg-[#14314f]" />
          <span className="absolute top-1 h-2 w-7 rounded-b-full border-b border-gold bg-cream/90" />
          10
        </span>
      </span>
    );
  }

  if (kind === "rocket") {
    return (
      <span className={cx("grid h-full w-full place-items-center", className)}>
        <span className="grid size-20 place-items-center rounded-full bg-gold-soft/45 text-gold">
          <Icon name="rocket" size={48} />
        </span>
      </span>
    );
  }

  if (kind === "trophy") {
    return (
      <span className={cx("relative grid h-full w-full place-items-center overflow-hidden bg-[#efe4d2]", className)}>
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(circle_at_center,_rgba(199,125,18,0.18),_transparent_62%)]" />
        <span className="relative grid size-20 place-items-center rounded-full bg-gold-soft text-gold">
          <span className="relative block h-11 w-12">
            <span className="absolute left-2 right-2 top-0 h-7 rounded-b-2xl rounded-t-md border-2 border-gold bg-gold/10" />
            <span className="absolute left-0 top-2 h-5 w-4 rounded-l-full border-2 border-r-0 border-gold" />
            <span className="absolute right-0 top-2 h-5 w-4 rounded-r-full border-2 border-l-0 border-gold" />
            <span className="absolute bottom-2 left-1/2 h-4 w-2 -translate-x-1/2 bg-gold" />
            <span className="absolute bottom-0 left-1/2 h-2 w-8 -translate-x-1/2 rounded-sm bg-gold" />
          </span>
        </span>
      </span>
    );
  }

  if (kind === "skyline") {
    return (
      <span className={cx("relative block h-full w-full overflow-hidden bg-[#efe4d2]", className)}>
        <span className="absolute bottom-8 left-1/2 h-28 w-[76%] -translate-x-1/2 rounded-full bg-sage/70" />
        <span className="absolute bottom-8 left-[18%] h-16 w-10 bg-[#b7c6bc]" />
        <span className="absolute bottom-8 left-[31%] h-24 w-12 bg-[#d6b474]" />
        <span className="absolute bottom-8 left-[47%] h-32 w-14 bg-[#9fb8b8]" />
        <span className="absolute bottom-8 right-[26%] h-20 w-12 bg-[#d6b474]" />
        <span className="absolute bottom-8 right-[13%] h-28 w-10 bg-[#8aa2a6]" />
        <span className="absolute inset-x-0 bottom-6 h-2 bg-gold/20" />
      </span>
    );
  }

  if (!image) {
    return null;
  }

  return (
    <Image
      alt=""
      className={cx("artwork-image object-contain transition duration-300", imageClassName, className)}
      fill
      sizes="(min-width: 1024px) 18vw, 40vw"
      src={image}
    />
  );
}
