"use client";

import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import type { Product } from "lib/shopify/types";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { GridTileImage } from "./grid/tile";

gsap.registerPlugin(Draggable);

interface CarouselGsapProps {
    products: Product[];
}

export function CarouselGsap({ products }: CarouselGsapProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        if (!containerRef.current || !sliderRef.current) return;

        const slider = sliderRef.current;
        const slides = slider.children;
        if (!slides || slides.length === 0) return;

        const slideWidth = (slides[0] as HTMLElement).offsetWidth + 24; // width + gap

        // Create draggable carousel
        const draggable = Draggable.create(slider, {
            type: "x",
            bounds: {
                minX: -(slideWidth * (slides.length - 3)),
                maxX: 0,
            },
            inertia: true,
            snap: (value) => Math.round(value / slideWidth) * slideWidth,
            edgeResistance: 0.65,
        });

        return () => {
            if (draggable && draggable[0]) {
                draggable[0].kill();
            }
        };
    }, [products]);

    if (!products?.length) return null;

    const carouselProducts = [...products, ...products, ...products];

    return (
        <div ref={containerRef} className="w-full overflow-hidden pb-12 pt-4">
            <ul
                ref={sliderRef}
                className="flex gap-6 cursor-grab active:cursor-grabbing"
            >
                {carouselProducts.map((product, i) => (
                    <li
                        key={`${product.handle}${i}`}
                        className="relative aspect-square h-[30vh] max-h-[275px] w-2/3 max-w-[475px] flex-none md:w-1/3"
                    >
                        <Link
                            href={`/product/${product.handle}`}
                            className="relative h-full w-full block"
                        >
                            <GridTileImage
                                alt={product.title}
                                label={{
                                    title: product.title,
                                    amount: product.priceRange.maxVariantPrice.amount,
                                    currencyCode: product.priceRange.maxVariantPrice.currencyCode,
                                }}
                                src={product.featuredImage?.url}
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
