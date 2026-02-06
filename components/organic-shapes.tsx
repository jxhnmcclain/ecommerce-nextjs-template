"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

interface OrganicShapeProps {
    type: "blob" | "splash" | "squiggle";
    color: string;
    className?: string;
    size?: number;
}

export function OrganicShape({ type, color, className = "", size = 200 }: OrganicShapeProps) {
    const shapeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!shapeRef.current) return;

        // Subtle floating animation
        gsap.to(shapeRef.current, {
            y: "+=20",
            rotation: "+=5",
            duration: 3 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });
    }, []);

    const getShapePath = () => {
        switch (type) {
            case "blob":
                return `M ${size * 0.5} ${size * 0.1} 
                C ${size * 0.8} ${size * 0.1}, ${size * 0.9} ${size * 0.4}, ${size * 0.9} ${size * 0.5}
                C ${size * 0.9} ${size * 0.7}, ${size * 0.7} ${size * 0.9}, ${size * 0.5} ${size * 0.9}
                C ${size * 0.3} ${size * 0.9}, ${size * 0.1} ${size * 0.7}, ${size * 0.1} ${size * 0.5}
                C ${size * 0.1} ${size * 0.3}, ${size * 0.2} ${size * 0.1}, ${size * 0.5} ${size * 0.1} Z`;
            case "splash":
                return `M ${size * 0.5} ${size * 0.05}
                C ${size * 0.7} ${size * 0.05}, ${size * 0.85} ${size * 0.15}, ${size * 0.95} ${size * 0.35}
                L ${size * 0.98} ${size * 0.5}
                C ${size * 0.95} ${size * 0.7}, ${size * 0.8} ${size * 0.85}, ${size * 0.6} ${size * 0.95}
                L ${size * 0.4} ${size * 0.95}
                C ${size * 0.2} ${size * 0.85}, ${size * 0.05} ${size * 0.7}, ${size * 0.02} ${size * 0.5}
                L ${size * 0.05} ${size * 0.35}
                C ${size * 0.15} ${size * 0.15}, ${size * 0.3} ${size * 0.05}, ${size * 0.5} ${size * 0.05} Z`;
            case "squiggle":
                return `M ${size * 0.1} ${size * 0.5}
                Q ${size * 0.25} ${size * 0.2}, ${size * 0.4} ${size * 0.5}
                T ${size * 0.7} ${size * 0.5}
                Q ${size * 0.85} ${size * 0.8}, ${size * 0.9} ${size * 0.5}`;
            default:
                return "";
        }
    };

    return (
        <div ref={shapeRef} className={`organic-shape ${className}`} style={{ width: size, height: size }}>
            <svg
                viewBox={`0 0 ${size} ${size}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d={getShapePath()}
                    fill={color}
                    stroke="#000000"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    );
}
