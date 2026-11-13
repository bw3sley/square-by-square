import { BoardCell } from "@/components/board-cell";
import { formatMoney } from "@/lib/savings";

interface BoardProps {
	goal: number;
	name: string;
	squares: number;
	total: number;
	done: Set<number>;
	pick: number | null;
	onToggle: (value: number) => void;
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
	return (
		<span className="inline-flex items-center gap-1.5">
			<span className={`size-4 rounded-[5px] ${swatch}`} />
			{label}
		</span>
	);
}

export function Board({
	goal,
	name,
	squares,
	total,
	done,
	pick,
	onToggle,
}: BoardProps) {
	const values = Array.from({ length: squares }, (_, i) => i + 1);

	return (
		<main className="relative isolate min-w-0 flex-[999_1_620px] rounded-3xl bg-card px-[22px] pt-[30px] pb-6 shadow-[0_1px_0_#e6decf,0_18px_40px_rgba(23,32,28,.08)]">
			<span
				aria-hidden="true"
				className="absolute -top-3 left-9 h-[26px] w-24 -rotate-[4deg] bg-sun/55"
			/>
			<span
				aria-hidden="true"
				className="absolute -top-3 right-9 h-[26px] w-24 rotate-[5deg] bg-sun/55"
			/>
			<div className="mb-[18px] flex flex-wrap items-end justify-between gap-3">
				<div className="flex flex-col">
					<span className="mb-1.5 text-[13px] font-semibold tracking-[.08em] text-muted uppercase">
						The board
					</span>
					<span className="font-display text-[44px] leading-none font-extrabold tracking-[-0.03em] text-forest">
						{formatMoney(goal)}
					</span>
					<span className="relative self-start px-1 font-hand text-[32px] leading-[1.15] font-bold text-[#7a5a0c]">
						{name}
						<svg
							width="100%"
							height="12"
							viewBox="0 0 200 12"
							preserveAspectRatio="none"
							fill="none"
							aria-hidden="true"
							className="absolute -bottom-0.5 left-0 -z-10"
						>
							<path
								d="M3 8c40-5 100-7 194-3"
								stroke="#F6C445"
								strokeWidth="8"
								strokeLinecap="round"
							/>
						</svg>
					</span>
				</div>
				<div className="flex flex-wrap gap-3.5 text-[13px] text-muted">
					<Legend
						swatch="border border-[#d8cfbd] bg-[#fbf8f1]"
						label="To save"
					/>
					<Legend
						swatch="border-[1.5px] border-leaf bg-mint-soft"
						label="Saved"
					/>
					<Legend
						swatch="border-[1.5px] border-honey bg-butter"
						label="Picked"
					/>
				</div>
			</div>
			<div className="grid grid-cols-6 gap-[5px] sm:grid-cols-12 sm:gap-1.5">
				{values.map((value) => (
					<BoardCell
						key={value}
						value={value}
						done={done.has(value)}
						picked={pick === value}
						onToggle={onToggle}
					/>
				))}
			</div>
			<p className="mt-[18px] mb-0 text-[13.5px] text-muted">
				Each square is a deposit of that amount. Tap one after you save it. All{" "}
				{squares} squares add up to {formatMoney(total)}.
			</p>
		</main>
	);
}
