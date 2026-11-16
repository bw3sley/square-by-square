import { Dices } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/savings";

interface TodaysDepositProps {
	pick: number | null;
	allDone: boolean;
	onRoll: () => void;
	onConfirm: () => void;
}

export function TodaysDeposit({
	pick,
	allDone,
	onRoll,
	onConfirm,
}: TodaysDepositProps) {
	let label = "Pick a square for me";
	if (allDone) {
		label = "Board complete!";
	} else if (pick !== null) {
		label = "Roll again";
	}

	return (
		<section className="flex flex-col gap-3.5 rounded-3xl bg-card p-[22px] shadow-[0_1px_0_#e6decf,0_10px_28px_rgba(23,32,28,.06)]">
			<div className="flex flex-col gap-1">
				<h2 className="m-0 font-display text-xl font-extrabold tracking-[-0.01em]">
					Today's deposit
				</h2>
				<span className="text-sm leading-[1.45] text-muted">
					Can't choose? Let the board pick a square for you.
				</span>
			</div>
			{pick !== null && (
				<div className="flex items-center justify-between gap-3 rounded-[18px] border-[1.5px] border-dashed border-honey bg-[#fff4d1] px-4 py-3.5">
					<div className="flex flex-col">
						<span className="text-[12.5px] font-semibold text-amber-ink">
							Put away
						</span>
						<span className="font-hand text-[40px] leading-none font-bold text-amber-ink">
							{formatMoney(pick)}
						</span>
					</div>
					<Button onClick={onConfirm}>Done</Button>
				</div>
			)}
			<Button variant="sun" onClick={onRoll} disabled={allDone}>
				<Dices className="size-[18px]" aria-hidden="true" />
				{label}
			</Button>
		</section>
	);
}
