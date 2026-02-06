import dynamic from "next/dynamic";
import Hero from "@/components/home/hero-section";
import { PageWrapper } from "@/components/page-wrapper";

// Dynamically import components below the fold
const ChatbotSection = dynamic(() =>
  import("@/components/home/chatbot-section").then((mod) => mod.ChatbotSection),
);
const WhyChooseUs = dynamic(() =>
  import("@/components/home/why-choose-us").then((mod) => mod.WhyChooseUs),
);
const HowItWorks = dynamic(() =>
  import("@/components/home/how-it-works").then((mod) => mod.HowItWorks),
);
const FAQSection = dynamic(() =>
  import("@/components/home/faq-section").then((mod) => mod.FAQSection),
);
const TestimonialsSection = dynamic(() =>
  import("@/components/home/testimonials-section").then(
    (mod) => mod.TestimonialsSection,
  ),
);
const BenefitsSection = dynamic(() =>
  import("@/components/home/benefits-section").then(
    (mod) => mod.BenefitsSection,
  ),
);

interface Category {
  id: number;
  nombre: string;
  tipo: number;
  tag: string;
  lead: string;
  imagen: string;
}

async function getCategories() {
  const res = await fetch("https://doctorrecetas.com/v3/api_categorias.php", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  const categories = await getCategories();

  const services = categories.map((cat: Category) => ({
    title: cat.nombre,
    description: cat.lead,
    imageSrc: cat.imagen,
    imageAlt: cat.nombre,
    href: `/servicios/${cat.tag?.toLowerCase().replace(/\s+/g, "-") || "otros"}`,
  }));
  return (
    <PageWrapper>
      <Hero />

      <section
        id="servicios"
        className="w-full py-12 md:py-24 relative bg-white"
      >
        <div className="w-full px-6 md:px-12 lg:px-[8%]">
          <div className="mb-12 text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Nuestros Servicios
            </h2>
            <p className="text-slate-600 text-lg">
              Explora nuestras soluciones médicas en línea
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service: any, index: number) => {
              const colors = [
                { bg: "bg-[#DEF7E7]", text: "text-[#3F6146]" },
                { bg: "bg-[#EBF5D5]", text: "text-[#7B8E4B]" },
                { bg: "bg-[#FDF0DD]", text: "text-[#B08953]" },
                { bg: "bg-[#E1EDFB]", text: "text-[#4B7EB0]" },
                { bg: "bg-[#F1E9FF]", text: "text-[#7B61B0]" },
                { bg: "bg-[#DEF7E7]", text: "text-[#3F6146]" },
              ];
              const color = colors[index % colors.length];

              return (
                <a
                  key={index}
                  href={service.href}
                  className={`${color.bg} rounded-[2.5rem] p-8 md:p-10 ${index < 3 ? "min-h-[280px] md:min-h-[320px]" : "min-h-[120px] md:min-h-[160px]"} relative overflow-hidden group transition-all hover:scale-[1.02] hover:shadow-2xl flex flex-col ${index < 3 ? "justify-start" : "justify-center"}`}
                >
                  <div
                    className={`relative z-10 ${index < 3 ? "w-[65%]" : "w-[60%]"}`}
                  >
                    <h3
                      className={`${color.text} ${index < 3 ? "text-2xl md:text-3xl lg:text-[2.2rem]" : "text-xl md:text-2xl lg:text-[1.8rem]"} font-bold ${index < 3 ? "mb-4" : "mb-0"} leading-tight`}
                    >
                      {service.title}
                    </h3>
                    {index < 3 && (
                      <p
                        className={`${color.text} opacity-90 text-sm md:text-base lg:text-lg leading-snug line-clamp-5 font-medium`}
                      >
                        {service.description}
                      </p>
                    )}
                  </div>
                  <div
                    className={`absolute right-[-10px] bottom-[-5px] ${index < 3 ? "w-[50%] h-[80%] md:h-[90%]" : "w-[40%] h-[90%] md:h-full"} pointer-events-none select-none`}
                  >
                    <img
                      src="/image_Cort.png"
                      alt="Servicio médico"
                      className="w-full h-full object-contain object-bottom-right transform transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <ChatbotSection />
      <WhyChooseUs />
      <HowItWorks />
      <FAQSection />
      <TestimonialsSection />
      <BenefitsSection />
    </PageWrapper>
  );
}
