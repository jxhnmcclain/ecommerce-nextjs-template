"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { MemphisButton } from "./memphis-button";
import { OrganicShape } from "./organic-shapes";

interface HeroMemphisProps {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
    productImage?: string;
    backgroundColor?: "pink" | "orange" | "lavender" | "cyan";
}

export function HeroMemphis({
    title,
    subtitle,
    ctaText,
    ctaHref,
    productImage,
    backgroundColor = "pink",
}: HeroMemphisProps) {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const buttonRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(titleRef.current, {
            y: 50,
            opacity: 0,
            duration: 0.8,
        })
            .from(
                subtitleRef.current,
                {
                    y: 30,
                    opacity: 0,
                    duration: 0.6,
                },
                "-=0.4"
            )
            .from(
                buttonRef.current,
                {
                    y: 20,
                    opacity: 0,
                    duration: 0.5,
                },
                "-=0.3"
            )
            .from(
                imageRef.current,
                {
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.8,
                },
                "-=0.6"
            );
    }, []);

    const bgColorClass = {
        pink: "bg-memphis-pink",
        orange: "bg-memphis-orange",
        lavender: "bg-memphis-lavender",
        cyan: "bg-memphis-cyan",
    }[backgroundColor];

    return (
        <section className={`relative ${bgColorClass} border-memphis-heavy overflow-hidden`}>
            {/* Organic Shapes */}
            <OrganicShape
                type="blob"
                color="#00FF7F"
                className="absolute top-10 left-10 opacity-30"
                size={150}
            />
            <OrganicShape
                type="splash"
                color="#FF69B4"
                className="absolute bottom-10 right-10 opacity-30"
                size={180}
            />

            <div className="container mx-auto px-4 py-20 md:py-32">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="z-10">
                        <h1
                            ref={titleRef}
                            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6 text-black"
                        >
                            {title}
                        </h1>
                        <p
                            ref={subtitleRef}
                            className="font-body text-lg md:text-xl mb-8 text-black max-w-lg"
                        >
                            {subtitle}
                        </p>
                        <div ref={buttonRef}>
                            <a href={ctaHref}>
                                <MemphisButton variant="lime">{ctaText}</MemphisButton>
                            </a>
                        </div>
                    </div>

                    {/* Product Image */}
                    {productImage && (
                        <div ref={imageRef} className="relative z-10">
                            <div className="relative w-full aspect-square max-w-md mx-auto shadow-memphis-lg">
                                <Image
                                    src={productImage}
                                    alt={title}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
