import { MILESTONES } from "@/lib/savings";
import { cn } from "@/lib/utils";

interface MilestonesProps {
	pct: number;
}

export function Milestones({ pct }: MilestonesProps) {
	const hitCount = MILESTONES.filter((m) => pct >= m).length;

	return (
		<section className="flex flex-col gap-4 rounded-3xl bg-card p-[22px] shadow-[0_1px_0_#e6decf,0_10px_28px_rgba(23,32,28,.06)]">
			<div className="flex items-baseline justify-between">
				<h2 className="m-0 font-display text-xl font-extrabold tracking-[-0.01em]">
					Milestones
				</h2>
				<span className="text-[13px] text-muted">
					{hitCount} of {MILESTONES.length}
				</span>
			</div>
			<div className="flex gap-1.5">
				{MILESTONES.map((m) => {
					const hit = pct >= m;
					return (
						<div
							key={m}
							className={cn(
								"flex flex-1 flex-col items-center gap-2 text-[12.5px] font-semibold text-muted",
								hit && "text-forest",
							)}
						>
							<span
								className={cn(
									"flex size-[54px] -rotate-6 items-center justify-center rounded-2xl border-2 border-dashed border-[#cfc5b2] bg-cream font-display text-sm font-extrabold text-[#8c8473]",
									hit &&
										"border-0 bg-sun text-[#2b2100] shadow-[0_6px_14px_rgba(246,196,69,.45)]",
								)}
							>
								{hit ? "★" : `${m}%`}
							</span>
							<span>{m === 100 ? "Goal!" : `${m}%`}</span>
						</div>
					);
				})}
			</div>
		</section>
	);
}
