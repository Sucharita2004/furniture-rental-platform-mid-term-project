import {
  Search,
  CalendarDays,
  Truck,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Find Your\nPerfect Piece",
    description:
      "Explore a carefully selected collection and discover furniture that feels right for your space.",
    tag: "EXPLORE COLLECTION",
    cardColor: "bg-[#E5D7C1]",
    accent: "text-[#6E5019]",
    border: "border-[#C7AE83]/60 hover:border-[#DDBE70]",
    glow: "bg-[#B89558]/25",
    iconBg: "bg-[#17243D]",
    iconColor: "text-[#DDBE70]",
  },
  {
    icon: CalendarDays,
    title: "Make It\nYour Own",
    description:
      "Choose your favourite pieces, select a rental duration and create a plan that works for you.",
    tag: "CHOOSE YOUR PLAN",
    cardColor: "bg-[#DFCBB6]", 
    accent: "text-[#6B4423]",
    border: "border-[#C29E7C]/60 hover:border-[#DDBE70]",
    glow: "bg-[#B5875E]/25",
    iconBg: "bg-[#17243D]",
    iconColor: "text-[#DDBE70]",
  },
  {
    icon: Truck,
    title: "Settle Into\nYour Space",
    description:
      "Complete your rental journey and bring home the comfort your space has been waiting for.",
    tag: "ENJOY YOUR SPACE",
    cardColor: "bg-[#E2CFAF]", 
    accent: "text-[#694E18]",
    border: "border-[#C4A56E]/60 hover:border-[#DDBE70]",
    glow: "bg-[#B38E4C]/25",
    iconBg: "bg-[#17243D]",
    iconColor: "text-[#DDBE70]",
  },
];

const AboutHowItWorks = () => {
  return (
    <section className="relative overflow-hidden bg-[#17243D] px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-28 xl:px-16">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#DDBE70]/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#B18C43]/[0.08] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 grid grid-cols-1 gap-7 sm:mb-14 lg:mb-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#DDBE70]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#DDBE70] sm:text-xs">
                The Journey
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              A space you love.
              <span className="block font-serif font-normal italic text-[#DDBE70]">
                Three steps away.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:ml-auto lg:pb-2">
            <p className="text-sm leading-7 text-white/65 sm:text-base">
              No complicated process. No unnecessary steps. Just a simpler
              way to bring beautiful furniture into your everyday life.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#DDBE70]">
                Simple from the start
              </span>
              <MoveRight size={17} className="text-[#DDBE70]" />
            </div>
          </div>
        </div>

        {/* Steps Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.tag}
                className={`group relative flex min-h-[350px] flex-col overflow-hidden rounded-[26px] border p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(0,0,0,0.45)] sm:min-h-[370px] sm:p-8 lg:min-h-[390px] lg:p-9 ${step.cardColor} ${step.border}`}
              >
                {/* Top Right Subtle Glow */}
                <div
                  className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl transition-all duration-700 group-hover:scale-125 ${step.glow}`}
                />

                {/* Top Row */}
                <div className="relative flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.iconBg} ${step.iconColor} shadow-md transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#17243D]/30 text-[#17243D] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#17243D] group-hover:bg-[#17243D] group-hover:text-[#DDBE70]">
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative mt-12">
                  <h3 className="whitespace-pre-line font-serif text-3xl font-semibold leading-tight tracking-tight text-[#17243D] transition-transform duration-500 group-hover:translate-x-1 sm:text-4xl">
                    {step.title}
                  </h3>

                  <p className="mt-5 max-w-[290px] text-sm font-medium leading-7 text-[#17243D]/80">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Detail */}
                <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-[#17243D]/20 pt-6">
                  <span
                    className={`text-[9px] font-bold uppercase tracking-[0.2em] sm:text-[10px] ${step.accent}`}
                  >
                    {step.tag}
                  </span>

                  <span className="h-px w-9 shrink-0 bg-[#17243D]/40 transition-all duration-500 group-hover:w-16 group-hover:bg-[#17243D]" />
                </div>

                {/* Hover Bottom Bar */}
                <div className="absolute bottom-0 left-0 h-[4px] w-0 bg-[#17243D] transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Bottom Detail */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:mt-14 sm:flex-row">
          <p className="text-center text-[10px] font-medium uppercase tracking-[0.22em] text-white/45 sm:text-left">
            From choosing to feeling at home
          </p>

          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-[#DDBE70]/50" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DDBE70]">
              That's FurniRent
            </span>
            <span className="h-px w-8 bg-[#DDBE70]/50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHowItWorks;