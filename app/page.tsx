import { BentoGrid } from "components/bento-grid";
import { Carousel } from "components/carousel";
import { HeroPastel } from "components/hero-pastel";
import Footer from "components/layout/footer";

export const metadata = {
  description:
    "DepaDopamina - Decoraciones únicas para transformar tu departamento en tu lugar favorito.",
  openGraph: {
    type: "website",
  },
};

export default function HomePage() {
  const categories = [
    {
      title: "Iluminación",
      description: "Lámparas que iluminan tu vida",
      href: "/search/lighting",
      size: "large" as const,
      color: "butter" as const,
    },
    {
      title: "Plantas",
      description: "Verde que da vida",
      href: "/search/plants",
      size: "medium" as const,
      color: "mint" as const,
    },
    {
      title: "Textiles",
      description: "Suavidad y confort",
      href: "/search/textiles",
      size: "small" as const,
      color: "peach" as const,
    },
    {
      title: "Arte",
      description: "Expresa tu estilo",
      href: "/search/art",
      size: "small" as const,
      color: "lavender" as const,
    },
    {
      title: "Organización",
      description: "Todo en su lugar",
      href: "/search/organization",
      size: "medium" as const,
      color: "sky" as const,
    },
    {
      title: "Aromas",
      description: "Fragancias que inspiran",
      href: "/search/scents",
      size: "small" as const,
      color: "pink" as const,
    },
  ];

  return (
    <>
      <HeroPastel
        title="Transforma tu depa en tu lugar favorito"
        subtitle="Decoraciones únicas que llenan tu espacio de alegría y personalidad. Descubre piezas especiales que te harán sonreír cada día."
        ctaText="Explorar colección"
        ctaHref="/search"
        backgroundColor="peach"
      />

      {/* Overlapping Decorative Element */}
      <div className="relative -mt-20 z-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-white/60 backdrop-blur-xl rounded-[40px] p-8 md:p-12 border border-white/50 shadow-float">
            <p className="text-center text-lg md:text-xl text-[#4A4A4A]/80 leading-relaxed">
              ✨ Cada pieza está seleccionada con amor para transformar tu espacio en un lugar lleno de <span className="font-display italic text-[#FFB5A7]">alegría</span> y <span className="font-display italic text-[#B8F4D3]">personalidad</span>
            </p>
          </div>
        </div>
      </div>

      {/* Categories Bento Grid */}
      <section className="bg-[#FFF9F0] py-24 relative">
        <BentoGrid title="Categorías" items={categories} />
      </section>

      {/* Bestsellers Carousel */}
      <section className="bg-[#FFB8D1] py-24 relative overflow-hidden">
        {/* Decorative flowers */}
        <div className="absolute top-10 right-10 w-20 h-20 opacity-15 animate-parallax-float">
          <FlowerDecoration />
        </div>
        <div className="absolute bottom-10 left-10 w-24 h-24 opacity-12 animate-parallax-float" style={{ animationDelay: "1.5s" }}>
          <FlowerDecoration />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="font-display text-5xl md:text-6xl text-center mb-6 text-[#4A4A4A]">
            Los más <span className="italic text-white">amados</span>
          </h2>
          <p className="text-center text-[#4A4A4A]/70 mb-16 text-lg max-w-2xl mx-auto">
            Nuestros productos favoritos de la comunidad
          </p>
        </div>
        <Carousel />
      </section>

      {/* Inspiration Section */}
      <section className="bg-[#D4C5F9] py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-5xl md:text-6xl text-center mb-16 text-[#4A4A4A]">
            <span className="italic">Inspírate</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-[32px] p-10 shadow-soft hover:shadow-float transition-all duration-500 hover:scale-[1.02] cursor-hover group">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FFD4C4] to-[#FFB5A7] rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <h3 className="font-display text-3xl mb-4 text-[#4A4A4A]">Espacios pequeños</h3>
              <p className="text-[#4A4A4A]/70 leading-relaxed">
                Maximiza cada rincón con soluciones inteligentes y decoración funcional.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-[32px] p-10 shadow-soft hover:shadow-float transition-all duration-500 hover:scale-[1.02] cursor-hover group">
              <div className="w-20 h-20 bg-gradient-to-br from-[#B8F4D3] to-[#B8E6FF] rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" y1="9" x2="9.01" y2="9" />
                  <line x1="15" y1="9" x2="15.01" y2="9" />
                </svg>
              </div>
              <h3 className="font-display text-3xl mb-4 text-[#4A4A4A]">Estilo personal</h3>
              <p className="text-[#4A4A4A]/70 leading-relaxed">
                Crea un espacio que refleje quién eres con piezas únicas y especiales.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-[32px] p-10 shadow-soft hover:shadow-float transition-all duration-500 hover:scale-[1.02] cursor-hover group">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FFF4B8] to-[#FFD4C4] rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="font-display text-3xl mb-4 text-[#4A4A4A]">Organización zen</h3>
              <p className="text-[#4A4A4A]/70 leading-relaxed">
                Encuentra la paz en el orden con soluciones de almacenamiento bonitas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#FFF9F0] py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-12 text-[#4A4A4A]">
            Lo que dicen nuestros clientes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#FFD4C4] rounded-3xl p-8 shadow-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#FFF4B8">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#4A4A4A] mb-4 italic">
                "¡Amo cada pieza que he comprado! Mi depa pasó de ser un espacio aburrido a mi lugar favorito del mundo."
              </p>
              <p className="text-[#4A4A4A] font-medium">— María, CDMX</p>
            </div>

            <div className="bg-[#B8E6FF] rounded-3xl p-8 shadow-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#FFF4B8">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#4A4A4A] mb-4 italic">
                "La calidad es increíble y el envío súper rápido. Cada detalle está pensado con amor."
              </p>
              <p className="text-[#4A4A4A] font-medium">— Carlos, Guadalajara</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function FlowerDecoration() {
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
            rx="16"
            ry="22"
            fill="#FFB5A7"
            fillOpacity="0.4"
            transform={`rotate(${angle} ${x} ${y})`}
          />
        );
      })}
    </svg>
  );
}
