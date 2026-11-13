import type { ReactNode } from "react";
import { formatMoney } from "@/lib/savings";

const RING = 2 * Math.PI * 62;

interface ProgressHeroProps {
	name: string;
	saved: number;
	total: number;
	doneCount: number;
	squares: number;
	pct: number;
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="flex flex-col gap-1 rounded-[18px] bg-white/8 p-3.5">
			<span className="text-[12.5px] text-mint">{label}</span>
			<span className="font-display text-xl font-bold">{children}</span>
		</div>
	);
}

export function ProgressHero({
	name,
	saved,
	total,
	doneCount,
	squares,
	pct,
}: ProgressHeroProps) {
	const ratio = total ? Math.min(1, saved / total) : 0;
	const dash = `${(RING * ratio).toFixed(1)} ${RING.toFixed(1)}`;

	return (
		<section className="relative flex flex-wrap items-center gap-7 overflow-hidden rounded-[28px] bg-forest p-7 text-white">
			<div
				aria-hidden="true"
				className="absolute -top-20 -right-[60px] size-[280px] rounded-full border-[36px] border-sun/10"
			/>
			<div className="relative size-[148px] shrink-0">
				<svg
					width="148"
					height="148"
					viewBox="0 0 148 148"
					role="img"
					aria-label={`${pct}% of the goal saved`}
				>
					<circle
						cx="74"
						cy="74"
						r="62"
						fill="none"
						stroke="rgba(255,255,255,.12)"
						strokeWidth="14"
					/>
					<circle
						cx="74"
						cy="74"
						r="62"
						fill="none"
						stroke="#F6C445"
						strokeWidth="14"
						strokeLinecap="round"
						strokeDasharray={dash}
						transform="rotate(-90 74 74)"
						className="transition-[stroke-dasharray] duration-500"
					/>
				</svg>
				<div className="absolute inset-0 flex flex-col items-center justify-center">
					<span className="font-display text-[32px] font-extrabold tracking-[-0.03em]">
						{Math.round(pct)}%
					</span>
					<span className="text-xs text-mint">complete</span>
				</div>
			</div>
			<div className="relative flex min-w-0 flex-[1_1_280px] flex-col gap-1.5">
				<span className="text-sm font-semibold text-mint">{name}</span>
				<span className="font-display text-[44px] leading-none font-extrabold tracking-[-0.035em] sm:text-6xl">
					{formatMoney(saved)}
				</span>
				<span className="text-base text-[#ddede3]">
					saved of <strong className="text-white">{formatMoney(total)}</strong>
				</span>
			</div>
			<div className="relative grid min-w-0 flex-[1_1_340px] grid-cols-3 gap-2.5">
				<Stat label="Left to save">
					{formatMoney(Math.max(0, total - saved))}
				</Stat>
				<Stat label="Squares done">
					{doneCount}
					<span className="text-sm text-mint"> / {squares}</span>
				</Stat>
				<Stat label="12-month pace">
					{formatMoney(Math.ceil(total / 52))}
					<span className="text-[13px] text-mint">/wk</span>
				</Stat>
			</div>
		</section>
	);
}
