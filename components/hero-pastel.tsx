import Link from "next/link";

interface HeroPastelProps {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
    backgroundColor?: "peach" | "pink" | "mint" | "lavender" | "butter" | "sky";
}

export function HeroPastel({
    title,
    subtitle,
    ctaText,
    ctaHref,
}: HeroPastelProps) {
    return (
        <section className="relative overflow-hidden mesh-gradient grain-overlay min-h-[90vh] flex items-center">
            {/* Layered Floating Elements with Parallax */}
            <div className="absolute top-20 left-[10%] w-32 h-32 opacity-20 animate-parallax-float">
                <LayeredFlower color="#FFB8D1" />
            </div>
            <div className="absolute top-[30%] right-[15%] w-24 h-24 opacity-15 animate-parallax-float" style={{ animationDelay: "2s" }}>
                <OrganicBlob color="#D4C5F9" />
            </div>
            <div className="absolute bottom-32 left-[20%] w-40 h-40 opacity-25 animate-parallax-float" style={{ animationDelay: "4s" }}>
                <LayeredFlower color="#B8F4D3" />
            </div>
            <div className="absolute top-[60%] right-[25%] w-28 h-28 opacity-18 animate-parallax-float" style={{ animationDelay: "6s" }}>
                <OrganicBlob color="#FFF4B8" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Enhanced Typography with Mixed Styles */}
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl mb-8 leading-[1.1] text-[#4A4A4A]">
                        <span className="inline-block animate-fade-in-up">Transforma</span>{" "}
                        <span className="inline-block animate-fade-in-up italic text-[#FFB5A7]" style={{ animationDelay: "0.1s" }}>tu depa</span>{" "}
                        <span className="inline-block animate-fade-in-up" style={{ animationDelay: "0.2s" }}>en</span>
                        <br />
                        <span className="inline-block animate-fade-in-up italic" style={{ animationDelay: "0.3s" }}>tu lugar</span>{" "}
                        <span className="inline-block animate-fade-in-up font-black" style={{ animationDelay: "0.4s" }}>favorito</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-12 text-[#4A4A4A]/80 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
                        {subtitle}
                    </p>

                    {/* Glassmorphism Button with Glow */}
                    <Link
                        href={ctaHref}
                        className="inline-flex items-center gap-3 px-10 py-5 bg-white/40 backdrop-blur-xl text-[#4A4A4A] rounded-full font-semibold text-lg border border-white/50 shadow-glow hover:shadow-float hover:scale-105 hover:bg-white/60 transition-all duration-500 cursor-hover animate-fade-in-up group"
                        style={{ animationDelay: "0.6s" }}
                    >
                        {ctaText}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Bottom Wave Decoration */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#FFF9F0" />
                </svg>
            </div>
        </section>
    );
}

function LayeredFlower({ color }: { color: string }) {
    return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Outer petals layer */}
            <circle cx="50" cy="50" r="15" fill="#FFF4B8" opacity="0.8" />
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const x = 50 + Math.cos(rad) * 25;
                const y = 50 + Math.sin(rad) * 25;

                return (
                    <ellipse
                        key={i}
                        cx={x}
                        cy={y}
                        rx="18"
                        ry="26"
                        fill={color}
                        opacity="0.6"
                        transform={`rotate(${angle} ${x} ${y})`}
                    />
                );
            })}
            {/* Inner petals layer */}
            {[30, 90, 150, 210, 270, 330].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const x = 50 + Math.cos(rad) * 15;
                const y = 50 + Math.sin(rad) * 15;

                return (
                    <ellipse
                        key={`inner-${i}`}
                        cx={x}
                        cy={y}
                        rx="12"
                        ry="18"
                        fill={color}
                        opacity="0.8"
                        transform={`rotate(${angle} ${x} ${y})`}
                    />
                );
            })}
        </svg>
    );
}

function OrganicBlob({ color }: { color: string }) {
    return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z"
                fill={color}
                opacity="0.5"
            >
                <animate
                    attributeName="d"
                    dur="8s"
                    repeatCount="indefinite"
                    values="
                        M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z;
                        M50,15 C65,8 88,25 92,50 C88,75 65,92 50,85 C35,92 12,75 8,50 C12,25 35,8 50,15 Z;
                        M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z
                    "
                />
            </path>
        </svg>
    );
}
