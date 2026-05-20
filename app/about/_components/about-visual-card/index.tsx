import { cx } from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import type { AboutVisualCardProps } from "./types";

const tones = {
  blue: "bg-[#dbeef6] text-[#176a8a]",
  gold: "bg-[#f4e1bc] text-gold",
  green: "bg-[#e4eadc] text-[#4b7437]",
  orange: "bg-[#f4d7ad] text-[#e97610]",
  purple: "bg-[#ece2f5] text-[#7b59bf]",
  sage: "bg-[#e4eadc] text-[#536f5d]",
  violet: "bg-[#e8e0f3] text-[#6f5bbd]",
};

export function AboutVisualCard({ item, variant = "resource" }: AboutVisualCardProps) {
  const isResource = variant === "resource";

  return (
    <article
      className={cx(
        "group overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_14px_36px_rgba(13,28,47,0.04)] transition hover:-translate-y-1 hover:border-ink/20",
        isResource ? "min-h-[302px] p-5" : "min-h-[286px]",
      )}
    >
      {isResource ? (
        <>
          <div className="flex h-[92px] items-center justify-center">
            <span className={cx("grid size-[70px] place-items-center rounded-full", tones[item.tone])}>
              <Icon name={item.icon} size={42} />
            </span>
          </div>
          <h3 className="mx-auto mt-4 max-w-[150px] text-center font-serif text-[20px] font-bold leading-tight text-ink">{item.title}</h3>
          <p className="mt-7 text-[13px] font-semibold leading-6 text-muted">{item.description}</p>
          <div className="mt-6 flex justify-end">
            <span className="grid size-9 place-items-center rounded-full border border-line text-ink transition group-hover:translate-x-1">
              <Icon name="arrowRight" size={16} />
            </span>
          </div>
        </>
      ) : (
        <>
          <div className={cx("grid h-[145px] place-items-center", tones[item.tone])}>
            <span className="grid size-[82px] place-items-center rounded-full bg-surface/70">
              <Icon name={item.icon} size={52} />
            </span>
          </div>
          <div className="px-5 py-5 text-center">
            <h3 className="font-serif text-[20px] font-bold leading-tight text-ink">{item.title}</h3>
            <p className="mx-auto mt-4 max-w-[150px] text-[13px] font-semibold leading-6 text-muted">{item.description}</p>
          </div>
        </>
      )}
    </article>
  );
}
