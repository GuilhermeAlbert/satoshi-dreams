"use client";
import { useState } from "react";
import { useChallenge } from "@/app/_components/challenge-provider";
import { useLanguage } from "@/app/_components/language-provider";
import { challengeCopy } from "@/data/challenge-copy";
import { unitSats, satsPerBtc } from "@/lib/challenge";
import { formatBtc } from "@/lib/utils";
import { Icon } from "@/ui/components/icon";

export function PurchaseControls({
  slug,
  name,
  detail = false,
}: {
  slug: string;
  name: string;
  detail?: boolean;
}) {
  const challenge = useChallenge();
  const { locale } = useLanguage();
  const text = challengeCopy[locale];
  const quantity = challenge.quantity(slug);
  const more = challenge.canAdd(slug);
  const [draft, setDraft] = useState<string | null>(null);
  const missing = Math.max(
    0,
    unitSats(slug, challenge.quote) - Math.max(0, challenge.remainingSats),
  );
  function commit() {
    if (draft !== null && /^\d+$/.test(draft))
      challenge.setQuantity(slug, Math.min(Number(draft), quantity + more));
    setDraft(null);
  }
  return (
    <div className="purchase-controls">
      {quantity > 0 ? (
        <div className="flex h-12 items-center justify-between rounded-full border border-forest/25 bg-sage/60">
          <button
            type="button"
            className="grid size-12 shrink-0 place-items-center rounded-full hover:bg-forest/10"
            aria-label={`${text.decrease}: ${name}`}
            onClick={() => challenge.setQuantity(slug, quantity - 1)}
          >
            <Icon name="minus" size={18} />
          </button>
          <input
            aria-label={`${text.quantity}: ${name}`}
            className="w-full min-w-0 bg-transparent text-center text-sm font-extrabold tabular-nums outline-offset-[-2px]"
            inputMode="numeric"
            pattern="[0-9]*"
            value={draft ?? String(quantity)}
            onFocus={() => setDraft(String(quantity))}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
          />
          <button
            type="button"
            className="grid size-12 shrink-0 place-items-center rounded-full hover:bg-forest/10 disabled:opacity-35"
            aria-label={`${text.increase}: ${name}`}
            disabled={!more}
            onClick={() => challenge.add(slug)}
          >
            <Icon name="plus" size={18} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={!more}
          aria-label={`${text.add}: ${name}`}
          className="purchase-add flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-bold text-cream transition hover:bg-ink disabled:bg-ink/10 disabled:text-muted"
          onClick={() => challenge.add(slug)}
        >
          <Icon name="plus" size={17} />
          {more ? text.add : text.insufficient}
        </button>
      )}
      {!more && missing > 0 && (
        <p className="mt-2 text-xs leading-5 text-muted">
          {text.short}: {formatBtc(missing / satsPerBtc, locale)}
        </p>
      )}
      {detail && (
        <p className="mt-3 text-sm text-muted">
          {text.canBuy}:{" "}
          <strong className="text-ink tabular-nums">
            {new Intl.NumberFormat(locale).format(more)}
          </strong>
        </p>
      )}
    </div>
  );
}
