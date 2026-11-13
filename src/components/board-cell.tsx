import { formatMoney } from "@/lib/savings";
import { cn } from "@/lib/utils";

interface BoardCellProps {
	value: number;
	done: boolean;
	picked: boolean;
	onToggle: (value: number) => void;
}

export function BoardCell({ value, done, picked, onToggle }: BoardCellProps) {
	return (
		<button
			type="button"
			aria-pressed={done}
			aria-label={`Deposit ${formatMoney(value)}${done ? ", saved" : ", not saved yet"}`}
			onClick={() => onToggle(value)}
			className={cn(
				"relative min-h-[46px] cursor-pointer appearance-none rounded-xl border border-[#ece5d6] bg-[#fbf8f1] p-0 font-display text-[15px] leading-none font-semibold text-[#3a4a42] tabular-nums transition-[transform,background,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#d8cfbd] hover:bg-white hover:text-forest hover:shadow-[0_6px_14px_rgba(14,59,46,.08)] focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-forest active:scale-95 sm:min-h-[50px] sm:text-base",
				done && "cell-done border-mint-line bg-mint-soft font-bold text-forest",
				picked &&
					"cell-pick border-honey bg-butter text-[#5c3d00] shadow-[0_0_0_3px_rgba(227,178,60,.35)]",
			)}
		>
			<svg
				className="cell-ring pointer-events-none absolute top-[10%] left-[8%] h-[80%] w-[84%] overflow-visible"
				viewBox="0 0 100 60"
				preserveAspectRatio="none"
				aria-hidden="true"
			>
				<path
					pathLength="1"
					d="M74 9C58 2 26 3 12 15C-1 27 6 50 36 55C66 60 95 49 92 28C90 14 72 6 50 8"
				/>
			</svg>
			<span className="cell-num relative z-[1]">{value}</span>
		</button>
	);
}
