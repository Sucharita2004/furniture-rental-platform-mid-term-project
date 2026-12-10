import { Heart, Home, Sparkles, Truck, ArrowUpRight } from "lucide-react";

const AboutValues = () => {
  const values = [
    {
      number: "01",
      icon: Sparkles,
      title: "Beautiful Choices",
      description:
        "Discover furniture designed to bring character, comfort and style into your space.",
      background: "bg-[#F8F5ED]",
      iconBackground: "bg-[#E9DFC9]",
    },
    {
      number: "02",
      icon: Heart,
      title: "Made for You",
      description:
        "Choose furniture according to your lifestyle, room, needs and personal taste.",
      background: "bg-[#F1EBDD]",
      iconBackground: "bg-[#E5D7C0]",
    },
    {
      number: "03",
      icon: Home,
      title: "Flexible Living",
      description:
        "Rental gives you the freedom to change your space without permanent commitment.",
      background: "bg-[#FBF9F3]",
      iconBackground: "bg-[#EAE3D3]",
    },
    {
      number: "04",
      icon: Truck,
      title: "Easy Experience",
      description:
        "From discovering furniture to placing a rental request, keep the experience simple.",
      background: "bg-[#F3EFE5]",
      iconBackground: "bg-[#E7DDC9]",
    },
  ];

  return (
   <section className="relative overflow-hidden bg-[#243653] py-20 sm:py-24 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDBE70]/25 bg-[#DDBE70]/10 px-4 py-2">
              <Sparkles size={14} className="text-[#DDBE70]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E4CE9B] sm:text-xs">
                What We Believe
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
              More than furniture.
              <br />
              <span className="font-serif font-normal italic text-[#DDBE70]">
                It's your space.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#C0C7D1] sm:text-base lg:pb-2">
            Our approach is focused on making furniture rental feel simple,
            flexible and enjoyable. Because your space should reflect you.
          </p>
        </div>

        {/* Value Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:mt-16 xl:grid-cols-4 xl:gap-5">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.number}
                className={`group relative flex min-h-[330px] flex-col overflow-hidden rounded-[26px] border border-[#E7DDC9] ${value.background} p-6 shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_45px_rgba(0,0,0,0.25)] sm:p-7`}
              >
                {/* Top Section */}
                <div className="relative z-10 flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${value.iconBackground} transition-transform duration-300 group-hover:-translate-y-1`}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.7}
                      className="text-[#17243D]"
                    />
                  </div>

                  <span className="font-serif text-5xl font-bold tracking-tight text-[#17243D]/90 transition-colors duration-300 group-hover:text-[#17243D]">
                    {value.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="relative z-10 mt-10 flex-1">
                  <div className="mb-4 h-[2px] w-9 rounded-full bg-[#B18C43] transition-all duration-300 group-hover:w-16" />

                  <h3 className="text-xl font-bold tracking-tight text-[#17243D] sm:text-[22px]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#62666C]">
                    {value.description}
                  </p>
                </div>

                {/* Bottom Section */}
                <div className="relative z-10 mt-7 flex items-center justify-between border-t border-[#17243D]/10 pt-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#8B7957]">
                    Our Philosophy
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#243F68] text-white shadow-sm transition-all duration-300 group-hover:bg-[#17243D] group-hover:shadow-md">
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-7 right-7 h-[3px] origin-left scale-x-0 rounded-full bg-[#B18C43] transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
