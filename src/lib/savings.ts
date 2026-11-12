export type Currency = "BRL" | "USD" | "EUR";

export const CURRENCY: Currency = "BRL";
export const MIN_GOAL = 10;
export const MAX_GOAL = 300_000;
export const GOAL_PRESETS = [1000, 5000, 10000, 20000, 30000, 50000];
export const MILESTONES = [25, 50, 75, 100];

/** Smallest n where 1 + 2 + ... + n reaches the goal. */
export function squaresFor(goal: number) {
	return Math.max(1, Math.ceil((Math.sqrt(1 + 8 * goal) - 1) / 2));
}

/** Triangular number: sum of every square on a board of n squares. */
export function triangular(n: number) {
	return (n * (n + 1)) / 2;
}

function localeFor(currency: Currency) {
	if (currency === "USD") {
		return "en-US";
	}
	if (currency === "EUR") {
		return "de-DE";
	}
	return "pt-BR";
}

export function formatMoney(value: number, currency: Currency = CURRENCY) {
	return new Intl.NumberFormat(localeFor(currency), {
		style: "currency",
		currency,
		maximumFractionDigits: 0,
		minimumFractionDigits: 0,
	}).format(value);
}

export function formatNumber(value: number, currency: Currency = CURRENCY) {
	return new Intl.NumberFormat(localeFor(currency)).format(value);
}

export function currencySymbol(currency: Currency = CURRENCY) {
	if (currency === "USD") {
		return "$";
	}
	if (currency === "EUR") {
		return "€";
	}
	return "R$";
}

export function parseAmount(raw: string) {
	return Number.parseInt(raw.replace(/\D/g, ""), 10) || 0;
}

export function isValidGoal(amount: number) {
	return amount >= MIN_GOAL && amount <= MAX_GOAL;
}
