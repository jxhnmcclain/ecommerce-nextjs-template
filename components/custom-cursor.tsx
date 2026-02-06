"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
    const [cursorState, setCursorState] = useState<"normal" | "hover" | "click">("normal");
    const [isVisible, setIsVisible] = useState(false);
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Check for touch device
        const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
        if (isTouchDevice) return;

        setIsVisible(true);

        const onMouseMove = (e: MouseEvent) => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            }
        };

        const onMouseDown = () => setCursorState("click");
        const onMouseUp = () => setCursorState("normal");

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === "A" ||
                target.tagName === "BUTTON" ||
                target.closest("button") ||
                target.closest("a") ||
                target.style.cursor === "pointer"
            ) {
                setCursorState("hover");
            }
        };

        const onMouseOut = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === "A" ||
                target.tagName === "BUTTON" ||
                target.closest("button") ||
                target.closest("a")
            ) {
                setCursorState("normal");
            }
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);
        document.addEventListener("mouseover", onMouseOver);
        document.addEventListener("mouseout", onMouseOut);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("mouseover", onMouseOver);
            document.removeEventListener("mouseout", onMouseOut);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            ref={cursorRef}
            className="pointer-events-none fixed left-0 top-0 z-[10000] mix-blend-multiply transition-transform duration-75 ease-out"
            style={{
                transform: "translate3d(-100px, -100px, 0)",
                willChange: "transform",
            }}
        >
            <div
                className={`flex items-center justify-center transition-all duration-300 ${cursorState === "hover" ? "scale-150" : cursorState === "click" ? "scale-90" : "scale-100"
                    }`}
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Simple 6-petal flower */}
                    <path
                        d="M12 12C12 9 10 7 9 7C8 7 7 8 7 9C7 10 9 12 12 12Z"
                        fill="#FFB8D1"
                    />
                    <path
                        d="M12 12C9 12 7 14 7 15C7 16 8 17 9 17C10 17 12 15 12 12Z"
                        fill="#B8F4D3"
                    />
                    <path
                        d="M12 12C12 15 14 17 15 17C16 17 17 16 17 15C17 14 15 12 12 12Z"
                        fill="#D4C5F9"
                    />
                    <path
                        d="M12 12C15 12 17 10 17 9C17 8 16 7 15 7C14 7 12 9 12 12Z"
                        fill="#FFF4B8"
                    />
                    <circle cx="12" cy="12" r="3" fill="#FFD4C4" />
                </svg>
            </div>
        </div>
    );
}
