import { useEffect, useRef, useState } from "react";
import { Armchair, ArrowDownRight, ArrowRight, Check, Star } from "lucide-react";
import { Link } from "react-router-dom";

const HomeBanner = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  // 1. Lazy Load Video using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 2. Lazy load howar sathe sathe video play korar jonno
  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.log("Video autoplay prevented:", err);
      });
    }
  }, [shouldLoadVideo]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#17243D] flex flex-col justify-between"
    >
      {/* ================= FULL-SCREEN CRYSTAL CLEAR VIDEO ================= */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src={shouldLoadVideo ? "/vedio/banner-vedio.mp4" : undefined}
          poster="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="h-full w-full object-cover"
        />

        {/* Khub halka side gradient jate text pora jay kintu video 100% clear dekha jay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f1829]/75 via-[#0f1829]/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0f1829]/80 to-transparent" />
      </div>

      {/* ================= MAIN CONTENT (NO BIG BOX BLOCKING VIDEO) ================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 sm:pt-36 pb-10 my-auto">
        <div className="max-w-2xl">
          
          {/* Minimal Pill Badge with Armchair Icon */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#17243D]/55 backdrop-blur-md px-4 py-1.5">
            <Armchair size={14} className="text-[#DDBE70]" />
            <span className="text-[#DDBE70] text-xs font-medium tracking-wider uppercase">
              FurniRent • Curated Living
            </span>
          </div>

          {/* Clean Crisp Heading */}
          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[68px] leading-[1.05] tracking-[-0.03em] font-semibold text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Your Space.
            <br />
            <span className="text-[#DDBE70] italic font-normal">
              Your Style.
            </span>{" "}
            Your Way.
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm sm:text-base md:text-lg leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            Rent designer furniture with flexible monthly plans. Upgrade or swap pieces anytime your home needs a fresh look.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/furniture"
              className="group inline-flex items-center gap-3 rounded-full bg-[#DDBE70] px-7 py-3.5 text-sm sm:text-base font-bold text-[#17243D] transition-all duration-300 hover:bg-[#ebd18c] hover:scale-[1.03] shadow-xl"
            >
              Explore Collection
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#17243D] text-white transition-transform duration-300 group-hover:rotate-[-45deg]">
                <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#17243D]/45 backdrop-blur-md px-7 py-3.5 text-sm sm:text-base font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#17243D]"
            >
              How It Works
            </Link>
          </div>
        </div>
      </div>

      {/* ================= SLEEK BOTTOM BAR (TRUST + PRICE + SCROLL) ================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
          
          {/* Left: Trust & Rating */}
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                <span className="h-7 w-7 rounded-full border-2 border-[#17243D] bg-[#DDBE70]" />
                <span className="h-7 w-7 rounded-full border-2 border-[#17243D] bg-[#8CA6C5]" />
                <span className="h-7 w-7 rounded-full border-2 border-[#17243D] bg-[#C9B9A7]" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-white/90">
                120+ happy homes
              </span>
            </div>

            <div className="hidden sm:block h-4 w-px bg-white/25" />

            <div className="flex items-center gap-1.5">
              <Star size={15} fill="currentColor" className="text-[#DDBE70]" />
              <span className="text-sm font-bold text-white">4.8</span>
              <span className="text-xs text-white/75">customer rating</span>
            </div>
          </div>

          {/* Right: Compact Price Pill & Scroll */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-white/20 bg-[#17243D]/70 px-4 py-2 backdrop-blur-md">
              <span className="text-xs text-white/70">Plans from</span>
              <span className="text-base font-bold text-[#DDBE70]">₹699/mo</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                <Check size={12} />
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest text-white/70">
              <span>Scroll</span>
              <ArrowDownRight size={15} className="text-[#DDBE70]" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeBanner;