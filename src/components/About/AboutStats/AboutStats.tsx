
import {
  Sofa,
  CalendarDays,
  MousePointerClick,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    value: "Furniture",
    label: "For Different Spaces",
    description: "Thoughtfully selected pieces for every corner.",
    icon: Sofa,
  },
  {
    value: "Flexible",
    label: "Rental Options",
    description: "Rental choices that fit your lifestyle.",
    icon: CalendarDays,
  },
  {
    value: "Simple",
    label: "Rental Journey",
    description: "A smooth experience from browsing to delivery.",
    icon: MousePointerClick,
  },
  {
    value: "Customer",
    label: "Focused Experience",
    description: "Your comfort and satisfaction come first.",
    icon: ShieldCheck,
  },
];

const AboutStats = () => {
  return (
    <section className="relative overflow-hidden bg-[#F4F0E8] px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-[#DDBE70]/10 blur-3xl sm:h-80 sm:w-80" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-[#D8C7A5]/20 blur-3xl sm:h-80 sm:w-80" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 md:gap-7 lg:mb-16 lg:flex-row lg:items-end">
          <div className="w-full lg:max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A98A4D]/30 bg-white/50 px-3 py-2 sm:mb-5 sm:px-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A98A4D]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8B7546] sm:text-[10px] sm:tracking-[0.25em]">
                The FurniRent Difference
              </span>
            </div>

            <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-[#17243D] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              More than furniture.
              <br />
              <span className="font-serif font-normal italic text-[#A98A4D]">
                A better way to live.
              </span>
            </h2>
          </div>

          <div className="w-full max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-[#59675B] sm:text-base">
              We believe creating a beautiful space should feel simple,
              flexible and comfortable. That's what makes FurniRent different.
            </p>

            <div className="mt-4 flex items-center gap-3 sm:mt-5">
              <span className="h-px w-10 shrink-0 bg-[#A98A4D]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8B7546] sm:text-[10px] sm:tracking-[0.22em]">
                Made For Your Space
              </span>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isFeatured = index === 3;

            return (
              <div
                key={stat.label}
                className={`group relative flex min-h-[290px] flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(23,36,61,0.12)] sm:min-h-[310px] sm:rounded-[1.75rem] sm:p-7 lg:p-6 xl:p-7 ${
                  isFeatured
                    ? "border-[#263650] bg-gradient-to-br from-[#243550] via-[#17243D] to-[#111D32] text-white"
                    : "border-[#D8CDBB] bg-gradient-to-br from-[#FFFEFB] via-[#FAF7F0] to-[#F0E9DC] text-[#17243D] hover:border-[#B18C43]/60"
                }`}
              >
                {/* Decorative Background */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-2xl transition-all duration-500 group-hover:scale-150 sm:h-36 sm:w-36 ${
                    isFeatured ? "bg-[#DDBE70]/10" : "bg-[#DDBE70]/20"
                  }`}
                />

                {/* Icon and Arrow */}
                <div className="relative flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-[58px] sm:w-[58px] sm:rounded-[20px] ${
                      isFeatured
                        ? "border-[#DDBE70]/30 bg-[#DDBE70] text-[#17243D]"
                        : "border-[#DDBE70]/40 bg-[#F2E7D1] text-[#9B783B]"
                    }`}
                  >
                    <Icon size={24} strokeWidth={1.7} />
                  </div>

                  <div
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${
                      isFeatured
                        ? "border-white/20 text-[#DDBE70]"
                        : "border-[#A98A4D]/25 text-[#A98A4D]"
                    }`}
                  >
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative mt-8 sm:mt-9">
                  <h3
                    className={`break-words font-serif text-3xl font-medium tracking-tight sm:text-[2rem] ${
                      isFeatured ? "text-white" : "text-[#17243D]"
                    }`}
                  >
                    {stat.value}
                  </h3>

                  <p
                    className={`mt-2 text-sm font-semibold ${
                      isFeatured ? "text-[#E8CC8E]" : "text-[#8B7546]"
                    }`}
                  >
                    {stat.label}
                  </p>

                  <p
                    className={`mt-3 max-w-[260px] text-[13px] leading-6 sm:mt-4 ${
                      isFeatured ? "text-white/65" : "text-[#687064]"
                    }`}
                  >
                    {stat.description}
                  </p>
                </div>

                {/* Bottom Detail */}
                <div
                  className={`relative mt-auto flex items-center justify-between gap-2 border-t pt-5 ${
                    isFeatured ? "border-white/15" : "border-[#A98A4D]/20"
                  }`}
                >
                  <span
                    className={`text-[8px] font-semibold uppercase tracking-[0.16em] sm:text-[9px] sm:tracking-[0.2em] ${
                      isFeatured ? "text-white/50" : "text-[#8B7546]/80"
                    }`}
                  >
                    Comfortably Yours
                  </span>

                  <span
                    className={`h-px w-8 shrink-0 transition-all duration-500 group-hover:w-14 sm:w-10 sm:group-hover:w-16 ${
                      isFeatured ? "bg-[#DDBE70]/70" : "bg-[#A98A4D]/50"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Brand Detail */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2 text-center sm:mt-12 sm:gap-3">
          <span className="h-px w-5 bg-[#A98A4D]/50 sm:w-8" />

          <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-[#8B7546] sm:text-[9px] sm:tracking-[0.3em]">
            Thoughtfully Designed · Comfortably Yours
          </span>

          <span className="h-px w-5 bg-[#A98A4D]/50 sm:w-8" />
        </div>
      </div>
    </section>
  );
};

export default AboutStats;
