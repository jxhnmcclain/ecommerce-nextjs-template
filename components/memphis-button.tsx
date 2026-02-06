import clsx from "clsx";
import { ReactNode } from "react";

interface MemphisButtonProps {
    children: ReactNode;
    variant?: "pink" | "lime" | "cyan" | "orange" | "white";
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    className?: string;
    disabled?: boolean;
}

export function MemphisButton({
    children,
    variant = "white",
    onClick,
    type = "button",
    className = "",
    disabled = false,
}: MemphisButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                "btn-memphis",
                {
                    "btn-memphis-pink": variant === "pink",
                    "btn-memphis-lime": variant === "lime",
                    "btn-memphis-cyan": variant === "cyan",
                    "btn-memphis-orange": variant === "orange",
                },
                className
            )}
        >
            {children}
        </button>
    );
}
