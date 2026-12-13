import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheckCircle, FiShield, FiStar } from "react-icons/fi";
import { Armchair } from "lucide-react";

const FurnitureBanner = () => {
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);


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

    if (videoContainerRef.current) {
      observer.observe(videoContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

 
  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.log("Video autoplay prevented:", err);
      });
    }
  }, [shouldLoadVideo]);

  return (
    <section className="relative overflow-hidden bg-[#F7F4EE] pt-28 pb-16 md:pt-32 md:pb-24">

      <div className="pointer-events-none absolute -left-28 top-12 h-96 w-96 rounded-full bg-[#DDBE70]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[#17243D]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">

          {/* ================= LEFT EDITORIAL CONTENT (6 COLS) ================= */}
          <div className="lg:col-span-6">
            
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#17243D]/15 bg-white/90 px-4 py-2 shadow-sm backdrop-blur-md">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#17243D] text-[#DDBE70]">
                <Armchair size={13} />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#17243D]">
                FurniRent • Curated Catalog
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.03] tracking-tight text-[#17243D] sm:text-6xl lg:text-[62px]">
              Furniture That
              <span className="mt-1.5 flex items-center gap-3 font-serif italic font-normal text-[#B08D3B]">
                Fits Your
                <span className="hidden sm:inline-block h-[2px] w-14 bg-[#B08D3B]/50" />
              </span>
              <span className="block">Lifestyle.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg">
              Handpicked, designer-grade furniture tailored for modern living.
              Rent monthly, swap effortlessly, and transform any room without
              heavy upfront costs.
            </p>

     
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {["Living Room", "Bedroom", "Work From Home", "Dining"].map(
                (category) => (
                  <span
                    key={category}
                    className="rounded-full border border-[#17243D]/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#17243D] transition hover:border-[#B08D3B] hover:bg-[#17243D] hover:text-[#DDBE70]"
                  >
                    {category}
                  </span>
                )
              )}
            </div>

      
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
              <div className="rounded-2xl border border-[#17243D]/10 bg-white/90 p-4 shadow-sm backdrop-blur-md">
                <h3 className="text-xl font-extrabold text-[#17243D] sm:text-2xl">
                  500+
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-gray-500">
                  Designer Pieces
                </p>
              </div>

              <div className="rounded-2xl border border-[#17243D]/10 bg-[#17243D] p-4 text-white shadow-md">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xl font-extrabold text-[#DDBE70] sm:text-2xl">
                    4.8
                  </h3>
                  <FiStar
                    size={16}
                    className="text-[#DDBE70]"
                    fill="currentColor"
                  />
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-white/70">
                  Customer Rating
                </p>
              </div>

              <div className="rounded-2xl border border-[#17243D]/10 bg-white/90 p-4 shadow-sm backdrop-blur-md">
                <h3 className="text-xl font-extrabold text-[#17243D] sm:text-2xl">
                  48h
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-gray-500">
                  Express Setup
                </p>
              </div>
            </div>
          </div>

   
          <div ref={videoContainerRef} className="relative lg:col-span-6">
            {/* Asymmetric Cut-Corner Video Frame */}
            <div className="relative overflow-hidden rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl border-[5px] border-white bg-[#17243D] shadow-[0_25px_60px_rgba(23,36,61,0.22)]">
              <video
                ref={videoRef}
                src={shouldLoadVideo ? "/vedio/vedio1.mp4" : undefined}
                poster="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80"
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                className="h-[430px] w-full object-cover sm:h-[490px]"
              />

            
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#17243D]/85 via-[#17243D]/25 to-transparent" />

              
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DDBE70] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#DDBE70]" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/95">
                    Live Catalog Preview
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[11px] text-white/80">
                  <span className="inline-flex items-center gap-1">
                    <FiCheckCircle className="text-[#DDBE70]" /> Free Setup
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <FiShield className="text-[#DDBE70]" /> Insured
                  </span>
                </div>
              </div>
            </div>

          
            <div className="absolute -bottom-6 left-3 z-20 flex items-center gap-4 rounded-2xl border border-[#17243D]/10 bg-white/95 px-5 py-4 shadow-2xl backdrop-blur-md sm:-left-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Rent Starts At
                </p>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold text-[#17243D] sm:text-3xl">
                    ₹599
                  </span>
                  <span className="text-xs font-medium text-gray-500">
                    /month
                  </span>
                </div>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17243D] text-[#DDBE70]">
                <FiArrowUpRight size={19} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FurnitureBanner;