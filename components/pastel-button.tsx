import clsx from "clsx";
import { ReactNode } from "react";

interface PastelButtonProps {
    children: ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    variant?: "peach" | "pink" | "mint" | "lavender" | "butter" | "sky" | "white";
    size?: "sm" | "md" | "lg";
    className?: string;
}

export function PastelButton({
    children,
    onClick,
    type = "button",
    disabled = false,
    variant = "pink",
    size = "md",
    className,
}: PastelButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 cursor-hover disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:scale-105 active:scale-95";

    const variantStyles = {
        peach: "bg-[#FFD4C4] text-[#2D2D2D] hover:bg-[#FFCAB8]",
        pink: "bg-[#FFB8D1] text-[#2D2D2D] hover:bg-[#FFAAC7]",
        mint: "bg-[#B8F4D3] text-[#2D2D2D] hover:bg-[#A8ECC3]",
        lavender: "bg-[#D4C5F9] text-[#2D2D2D] hover:bg-[#C8B9F5]",
        butter: "bg-[#FFF4B8] text-[#2D2D2D] hover:bg-[#FFEFAA]",
        sky: "bg-[#B8E6FF] text-[#2D2D2D] hover:bg-[#A8DCFF]",
        white: "bg-white text-[#2D2D2D] hover:bg-[#F5F5F5]",
    };

    const sizeStyles = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        >
            {children}
        </button>
    );
}
