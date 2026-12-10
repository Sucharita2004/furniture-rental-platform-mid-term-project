import { ArrowUpRight, Sparkles, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#E9DFCC] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#C6AE83]/20 blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[24px] border border-[#E8DFD0] bg-[#FBF9F4] px-5 py-9 shadow-[0_16px_45px_rgba(36,54,83,0.08)] sm:px-8 sm:py-10 lg:rounded-[28px] lg:px-10 lg:py-11">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {/* Small Label */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B18C43]/25 bg-[#F0E8D9] px-3.5 py-1.5">
              <Sparkles size={12} className="text-[#A1844D]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#806A40] sm:text-[10px]">
                Your Space, Your Story
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold leading-[1.2] tracking-tight text-[#243653] sm:text-3xl md:text-4xl lg:text-[46px]">
              Ready to create a space
              <br />
              that{" "}
              <span className="font-serif font-normal italic text-[#A1844D]">
                feels like you?
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-[#77746D] sm:text-sm sm:leading-7">
              Explore our furniture collection and find pieces that fit your
              lifestyle, reflect your personality and make every corner feel
              like home.
            </p>

            {/* Action */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/furniture"
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#243653] bg-[#243653] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(36,54,83,0.12)] transition-colors duration-300 ease-in-out hover:border-[#B18C43] hover:bg-[#DDBE70] hover:text-[#17243D] hover:shadow-[0_8px_20px_rgba(177,140,67,0.18)] active:bg-[#C9A957] sm:text-sm"
              >
                Explore Furniture
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <span className="flex items-center gap-2 text-[10px] font-medium tracking-wide text-[#8B7957] sm:text-xs">
                <span className="h-px w-5 bg-[#B18C43]" />
                Find your perfect fit
                <MoveRight size={12} />
              </span>
            </div>

            {/* Bottom Detail */}
            <div className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-3">
              <span className="h-px flex-1 bg-[#243653]/10" />
              <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[#A18B60] sm:text-[9px]">
                Make Room For Better Living
              </span>
              <span className="h-px flex-1 bg-[#243653]/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;
