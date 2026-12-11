"use client";
import { useChallenge } from "@/app/_components/challenge-provider";
import { useLanguage } from "@/app/_components/language-provider";
import { challengeCopy } from "@/data/challenge-copy";
import { formatBtc, formatPercent } from "@/lib/utils";

export function BudgetSummary({ compact = false }: { compact?: boolean }) {
  const challenge = useChallenge();
  const { locale } = useLanguage();
  const text = challengeCopy[locale];
  const percent = Math.min(100, Math.max(0, challenge.percent));
  return (
    <div className={compact ? "budget-summary compact" : "budget-summary"}>
      <div className="budget-values grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold opacity-75">
            {text.spent} <span className="text-[10px]">BTC</span>
          </p>
          <p className="mt-1 text-base font-extrabold tabular-nums sm:text-xl">
            {formatBtc(challenge.spentBtc, locale).replace(/ BTC$/, "")}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold opacity-75">
            {challenge.remainingSats < 0 ? text.exceeded : text.remaining}{" "}
            <span className="text-[10px]">BTC</span>
          </p>
          <p className="mt-1 text-base font-extrabold tabular-nums sm:text-xl">
            {formatBtc(Math.abs(challenge.remainingBtc), locale).replace(
              / BTC$/,
              "",
            )}
          </p>
        </div>
      </div>
      <div
        aria-label={text.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent * 100) / 100}
        aria-valuetext={`${formatPercent(challenge.percent, locale)}% ${text.used}`}
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-current/15"
        role="progressbar"
      >
        <div
          className="budget-progress h-full rounded-full bg-gold"
          style={{ width: `${percent}%` }}
        />
      </div>
      {!compact && (
        <p className="mt-3 text-xs opacity-75">
          {formatPercent(challenge.percent, locale)}% {text.used}
        </p>
      )}
    </div>
  );
}
