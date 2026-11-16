import { useState } from "react";
import { Board } from "@/components/board";
import { GoalDialog } from "@/components/goal-dialog";
import { Header } from "@/components/header";
import { Milestones } from "@/components/milestones";
import { ProgressHero } from "@/components/progress-hero";
import { TodaysDeposit } from "@/components/todays-deposit";
import { Button } from "@/components/ui/button";
import { squaresFor, triangular } from "@/lib/savings";
import { useSavingsStore } from "@/stores/savings-store";

export function App() {
	const { goal, name, checked, hasGoal, toggle, setGoal, clear } =
		useSavingsStore();

	const [modalOpen, setModalOpen] = useState(!hasGoal);
	const [pick, setPick] = useState<number | null>(null);
	const [resetArmed, setResetArmed] = useState(false);

	const squares = squaresFor(goal);
	const total = triangular(squares);
	const done = new Set(checked);
	const saved = checked.reduce((sum, x) => sum + x, 0);
	const pct = total ? Math.round(Math.min(1, saved / total) * 1000) / 10 : 0;
	const allDone = checked.length >= squares;
	const label = name || "My savings goal";

	function toggleSquare(value: number) {
		toggle(value);
		setResetArmed(false);
		if (pick === value) {
			setPick(null);
		}
	}

	function roll() {
		let open: number[] = [];
		for (let i = 1; i <= squares; i++) {
			if (!done.has(i) && i !== pick) {
				open.push(i);
			}
		}
		if (!open.length && pick !== null) {
			open = [pick];
		}
		if (open.length) {
			setPick(open[Math.floor(Math.random() * open.length)]);
		}
	}

	function reset() {
		if (!resetArmed) {
			setResetArmed(true);
			return;
		}
		clear();
		setPick(null);
		setResetArmed(false);
	}

	return (
		<div className="min-h-screen paper-dots px-4 pt-7 pb-[72px]">
			<div className="mx-auto flex max-w-[1240px] flex-col gap-6">
				<Header
					onEditGoal={() => {
						setResetArmed(false);
						setModalOpen(true);
					}}
				/>

				<ProgressHero
					name={label}
					saved={saved}
					total={total}
					doneCount={checked.length}
					squares={squares}
					pct={pct}
				/>

				<div className="flex flex-wrap items-start gap-6">
					<Board
						goal={goal}
						name={label}
						squares={squares}
						total={total}
						done={done}
						pick={pick}
						onToggle={toggleSquare}
					/>

					<aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
						<TodaysDeposit
							pick={pick}
							allDone={allDone}
							onRoll={roll}
							onConfirm={() => pick !== null && toggleSquare(pick)}
						/>
						<Milestones pct={pct} />
						<Button variant="quiet" onClick={reset}>
							{resetArmed ? "Tap again to clear every square" : "Clear board"}
						</Button>
					</aside>
				</div>
			</div>

			{modalOpen && (
				<GoalDialog
					hasGoal={hasGoal}
					initialGoal={goal}
					initialName={hasGoal ? name : ""}
					checked={checked}
					onSave={(nextGoal, nextName) => {
						setGoal(nextGoal, nextName);
						setPick(null);
						setModalOpen(false);
					}}
					onClose={() => setModalOpen(false)}
				/>
			)}
		</div>
	);
}
