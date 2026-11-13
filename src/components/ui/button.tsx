import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
	primary:
		"bg-forest text-white hover:bg-forest-deep disabled:cursor-not-allowed disabled:bg-[#9aa59e]",
	sun: "bg-sun text-[#2b2100] hover:bg-sun-deep disabled:cursor-not-allowed disabled:bg-[#e9e1cc] disabled:text-[#7a7462]",
	quiet:
		"border-[1.5px] border-dashed border-[#d9a99f] bg-transparent text-[#8a2e1f]",
} as const;

export interface ButtonProps extends ComponentProps<"button"> {
	variant?: keyof typeof variants;
}

export function Button({
	variant = "primary",
	className,
	type = "button",
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={cn(
				"inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full px-[18px] text-[15px] font-semibold transition-[background,transform] duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-forest active:scale-[.98]",
				variants[variant],
				className,
			)}
			{...props}
		/>
	);
}
