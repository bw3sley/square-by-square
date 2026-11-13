import { PencilLine } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
	onEditGoal: () => void;
}

export function Logo() {
	return (
		<div
			aria-hidden="true"
			className="flex size-11 -rotate-6 items-center justify-center rounded-[14px] bg-forest"
		>
			<svg
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="#F6C445"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<rect x="3" y="3" width="7" height="7" rx="1.5" />
				<rect x="14" y="3" width="7" height="7" rx="1.5" />
				<rect x="3" y="14" width="7" height="7" rx="1.5" />
				<path d="m14.5 17.5 2 2 4-4.5" />
			</svg>
		</div>
	);
}

export function Header({ onEditGoal }: HeaderProps) {
	return (
		<header className="flex flex-wrap items-center justify-between gap-4">
			<div className="flex items-center gap-3">
				<Logo />
				<div className="flex flex-col">
					<span className="font-display text-[22px] font-extrabold tracking-[-0.02em]">
						Square by Square
					</span>
					<span className="text-[13px] text-muted">
						Your savings board, no marker needed
					</span>
				</div>
			</div>
			<Button onClick={onEditGoal}>
				<PencilLine className="size-[18px]" aria-hidden="true" />
				Edit goal
			</Button>
		</header>
	);
}
