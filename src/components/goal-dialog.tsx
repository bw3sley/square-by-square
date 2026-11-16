import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
	currencySymbol,
	formatMoney,
	formatNumber,
	GOAL_PRESETS,
	isValidGoal,
	MIN_GOAL,
	MAX_GOAL,
	parseAmount,
	squaresFor,
	triangular,
} from "@/lib/savings";
import { cn } from "@/lib/utils";

interface GoalDialogProps {
	hasGoal: boolean;
	initialGoal: number;
	initialName: string;
	checked: number[];
	onSave: (goal: number, name: string) => void;
	onClose: () => void;
}

const DECOR = [1, 1, 1, 0, 0, 1, 0, 0, 0, 0];

export function GoalDialog({
	hasGoal,
	initialGoal,
	initialName,
	checked,
	onSave,
	onClose,
}: GoalDialogProps) {
	const [draft, setDraft] = useState(String(initialGoal));
	const [draftName, setDraftName] = useState(initialName);

	const amount = parseAmount(draft);
	const valid = isValidGoal(amount);
	const n = valid ? squaresFor(amount) : 0;
	const drops = hasGoal && valid ? checked.filter((x) => x > n).length : 0;

	useEffect(() => {
		if (!hasGoal) {
			return;
		}
		function onKey(event: KeyboardEvent) {
			if (event.key === "Escape") {
				onClose();
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [hasGoal, onClose]);

	function save() {
		if (valid) {
			onSave(amount, draftName);
		}
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm">
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="goal-title"
				className="flex max-h-[calc(100vh-32px)] w-full max-w-[520px] flex-col overflow-y-auto rounded-[28px] bg-cream shadow-[0_30px_80px_rgba(0,0,0,.3)]"
			>
				<div className="relative flex flex-col gap-3.5 overflow-hidden rounded-t-[28px] bg-forest px-[26px] pt-[26px] pb-[22px] text-white">
					<div
						aria-hidden="true"
						className="absolute top-[22px] right-5 grid rotate-[8deg] grid-cols-[repeat(5,18px)] gap-[5px] opacity-90"
					>
						{DECOR.map((on, i) => (
							<span
								key={i}
								className={cn(
									"h-[18px] rounded-[5px]",
									on ? "bg-sun" : "bg-white/18",
								)}
							/>
						))}
					</div>
					{hasGoal && (
						<button
							type="button"
							aria-label="Close"
							onClick={onClose}
							className="absolute top-3.5 right-3.5 z-[1] flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-white/14 text-white"
						>
							<X className="size-[18px]" aria-hidden="true" />
						</button>
					)}
					<span className="text-[13px] font-semibold tracking-[.06em] text-mint uppercase">
						{hasGoal ? "Edit goal" : "Step 1 of 1"}
					</span>
					<h2
						id="goal-title"
						className="m-0 max-w-[320px] font-display text-[30px] leading-[1.05] font-extrabold tracking-[-0.025em]"
					>
						{hasGoal ? "Change your goal" : "How much do you want to save?"}
					</h2>
					<p className="m-0 max-w-[380px] text-[14.5px] leading-normal text-[#ddede3]">
						Each square is one deposit, starting at 1 and going up by 1. We draw
						the board, so you don't have to.
					</p>
				</div>

				<div className="flex flex-col gap-5 px-[26px] pt-6 pb-[26px]">
					<div className="grid grid-cols-3 gap-2">
						{GOAL_PRESETS.map((value) => {
							const on = amount === value;
							return (
								<button
									key={value}
									type="button"
									onClick={() => setDraft(String(value))}
									className={cn(
										"flex min-h-16 cursor-pointer flex-col gap-0.5 rounded-[14px] border-[1.5px] border-line bg-cream px-3.5 py-3 text-left text-ink transition-colors hover:border-[#b9ae99]",
										on &&
											"border-forest bg-forest text-white hover:border-forest",
									)}
								>
									<span className="font-display text-[17px] font-bold">
										{formatMoney(value)}
									</span>
									<span
										className={cn(
											"text-[12.5px] font-medium text-muted",
											on && "text-mint",
										)}
									>
										{squaresFor(value)} squares
									</span>
								</button>
							);
						})}
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="goal-amount" className="text-sm font-semibold">
							Or type your own amount
						</label>
						<div className="flex min-h-[58px] items-center gap-2.5 rounded-2xl border-[1.5px] border-[#d9cfbc] bg-white px-4">
							<span className="font-display text-xl font-bold text-muted">
								{currencySymbol()}
							</span>
							<input
								id="goal-amount"
								type="text"
								inputMode="numeric"
								autoComplete="off"
								value={amount ? formatNumber(amount) : ""}
								onChange={(e) =>
									setDraft(e.target.value.replace(/\D/g, "").slice(0, 7))
								}
								onKeyDown={(e) => {
									if (e.key === "Enter") {
										save();
									}
								}}
								className="min-w-0 flex-1 border-0 bg-transparent font-display text-2xl font-bold text-ink outline-none"
							/>
						</div>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="goal-name" className="text-sm font-semibold">
							What's it for?{" "}
							<span className="font-normal text-muted">(optional)</span>
						</label>
						<input
							id="goal-name"
							type="text"
							maxLength={40}
							placeholder="e.g. em 2027, trip to Lisbon"
							value={draftName}
							onChange={(e) => setDraftName(e.target.value)}
							className="min-h-[52px] rounded-2xl border-[1.5px] border-[#d9cfbc] bg-white px-4 text-base font-medium text-ink"
						/>
					</div>

					{valid ? (
						<>
							<div className="flex items-center gap-3.5 rounded-[18px] bg-mint-soft px-4 py-3.5">
								<span className="flex size-[52px] shrink-0 items-center justify-center rounded-[14px] bg-forest font-display text-[19px] font-extrabold text-sun">
									{n}
								</span>
								<div className="flex flex-col gap-0.5">
									<span className="text-[15px] font-semibold text-forest">
										{n} squares, from {formatMoney(1)} to {formatMoney(n)}
									</span>
									<span className="text-[13.5px] text-[#2f5b4a]">
										Fill them all and you'll have {formatMoney(triangular(n))}.
									</span>
								</div>
							</div>
							{drops > 0 && (
								<span className="text-sm text-danger">
									{drops}{" "}
									{drops === 1 ? "saved square is" : "saved squares are"} past
									the new board and will be removed.
								</span>
							)}
						</>
					) : (
						<span className="text-sm text-danger">
							{amount < MIN_GOAL
								? `Enter at least ${formatMoney(MIN_GOAL)}.`
								: `Keep it under ${formatMoney(MAX_GOAL)} so the board stays usable.`}
						</span>
					)}

					<Button
						onClick={save}
						disabled={!valid}
						className="min-h-14 text-base"
					>
						{hasGoal ? "Save goal" : "Draw my board"}
					</Button>
				</div>
			</div>
		</div>
	);
}
