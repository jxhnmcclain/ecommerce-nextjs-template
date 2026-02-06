import Image from "next/image";
import Link from "next/link";

interface BentoBoxItem {
    title: string;
    description?: string;
    image?: string;
    href: string;
    size: "small" | "medium" | "large";
    color: "peach" | "pink" | "mint" | "lavender" | "butter" | "sky";
}

interface BentoGridProps {
    items: BentoBoxItem[];
    title?: string;
}

export function BentoGrid({ items, title }: BentoGridProps) {
    const bgColors = {
        peach: "bg-[#FFD4C4]",
        pink: "bg-[#FFB8D1]",
        mint: "bg-[#B8F4D3]",
        lavender: "bg-[#D4C5F9]",
        butter: "bg-[#FFF4B8]",
        sky: "bg-[#B8E6FF]",
    };

    const sizeClasses = {
        small: "col-span-1 row-span-1",
        medium: "col-span-1 md:col-span-2 row-span-1",
        large: "col-span-1 md:col-span-2 row-span-2",
    };

    return (
        <div className="container mx-auto px-4 py-16">
            {title && (
                <h2 className="font-display text-4xl md:text-5xl text-center mb-12 text-[#4A4A4A]">
                    {title}
                </h2>
            )}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
                {items.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className={`${sizeClasses[item.size]} ${bgColors[item.color]} rounded-3xl p-6 flex flex-col justify-end overflow-hidden relative group cursor-hover transition-all duration-500 hover:scale-[1.03] hover:shadow-float animate-fade-in-up`}
                        style={{
                            animationDelay: `${index * 0.15}s`,
                        }}
                    >
                        {item.image && (
                            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                            </div>
                        )}

                        <div className="relative z-10 transform transition-transform duration-500 group-hover:translate-y-[-4px]">
                            <h3 className={`font-display text-2xl md:text-3xl mb-2 ${item.image ? "text-white" : "text-[#4A4A4A]"}`}>
                                {item.title}
                            </h3>
                            {item.description && (
                                <p className={`text-sm md:text-base ${item.image ? "text-white/90" : "text-[#4A4A4A]/70"}`}>
                                    {item.description}
                                </p>
                            )}
                        </div>

                        {/* Enhanced Decorative flower */}
                        <div className="absolute top-4 right-4 w-10 h-10 opacity-20 group-hover:opacity-40 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                            <FlowerIcon />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

function FlowerIcon() {
    return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="12" fill="#FFF4B8" />
            {[0, 72, 144, 216, 288].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const x = 50 + Math.cos(rad) * 20;
                const y = 50 + Math.sin(rad) * 20;

                return (
                    <ellipse
                        key={i}
                        cx={x}
                        cy={y}
                        rx="14"
                        ry="20"
                        fill="currentColor"
                        fillOpacity="0.8"
                        transform={`rotate(${angle} ${x} ${y})`}
                    />
                );
            })}
        </svg>
    );
}
