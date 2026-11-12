import { produce } from "immer";
import { create } from "zustand";
import { MIN_GOAL, squaresFor } from "@/lib/savings";

/** Same key and shape as the prototype, so existing boards keep working. */
const STORE_KEY = "savings-challenge:v1";

interface SavedBoard {
	goal: number;
	name: string;
	checked: number[];
}

interface SavingsState extends SavedBoard {
	hasGoal: boolean;
	toggle: (square: number) => void;
	setGoal: (goal: number, name: string) => void;
	clear: () => void;
}

function loadBoard(): (SavedBoard & { hasGoal: boolean }) | null {
	try {
		const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "null");
		if (!saved || typeof saved.goal !== "number" || saved.goal < MIN_GOAL) {
			return null;
		}
		const n = squaresFor(saved.goal);
		const checked = Array.isArray(saved.checked)
			? saved.checked.filter(
					(x: unknown): x is number =>
						typeof x === "number" && x >= 1 && x <= n,
				)
			: [];
		return {
			goal: saved.goal,
			name: typeof saved.name === "string" ? saved.name : "",
			checked,
			hasGoal: true,
		};
	} catch {
		return null;
	}
}

function saveBoard({ goal, name, checked }: SavedBoard) {
	try {
		localStorage.setItem(
			STORE_KEY,
			JSON.stringify({
				goal,
				name,
				checked,
				updatedAt: new Date().toISOString(),
			}),
		);
	} catch {
		// Storage can be full or blocked; the board still works for this visit.
	}
}

export const useSavingsStore = create<SavingsState>()((set, get) => ({
	goal: 30000,
	name: "",
	checked: [],
	hasGoal: false,
	...loadBoard(),

	toggle(square) {
		set(
			produce((state: SavingsState) => {
				const at = state.checked.indexOf(square);
				if (at >= 0) {
					state.checked.splice(at, 1);
				} else {
					state.checked.push(square);
				}
			}),
		);
		saveBoard(get());
	},

	setGoal(goal, name) {
		const n = squaresFor(goal);
		set((state) => ({
			goal,
			name: name.trim(),
			checked: state.checked.filter((x) => x <= n),
			hasGoal: true,
		}));
		saveBoard(get());
	},

	clear() {
		set({ checked: [] });
		saveBoard(get());
	},
}));
