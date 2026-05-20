export function Logo() {
  return (
    <span aria-label="Satoshi Dreams" className="flex shrink-0 items-center gap-2.5">
      <span className="relative grid size-[48px] place-items-center rounded-full border-2 border-ink bg-cream">
        <span className="relative size-[32px] overflow-hidden rounded-full bg-ink">
          <span className="absolute left-1/2 top-[7px] size-[15px] -translate-x-1/2 rounded-full bg-cream" />
          <span className="absolute bottom-[-2px] left-1/2 h-[23px] w-[30px] -translate-x-1/2 rounded-t-full bg-cream" />
          <span className="absolute inset-0 bg-ink/75" />
        </span>
        <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-gold text-[13px] font-black leading-none text-cream">
          ₿
        </span>
      </span>
      <span className="text-[26px] font-bold leading-[0.92] text-ink">
        satoshi
        <br />
        dreams
      </span>
    </span>
  );
}
