import {
  ArrowRight,
  Sofa,
  Home,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";

const HomeCTA = () => {
  return (
    <section className="w-full bg-[#F6F8FB] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
     
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[#DCE3EE] bg-gradient-to-br from-[#FAF4E4] via-[#FCFBF7] to-[#EEF2F7] shadow-[0_20px_50px_-15px_rgba(23,36,61,0.08)]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D9B8]/70 bg-white/60 px-6 py-4 backdrop-blur-sm sm:px-12">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#17243D] text-[#DDBE70]">
                <Home size={14} />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8A6924]">
                Make Your Space Yours
              </span>
            </div>

            <span className="hidden text-xs font-semibold tracking-wider text-[#5C6B82] sm:inline-block">
              CURATED FURNITURE RENTALS
            </span>
          </div>

          {/* Center Split Stage */}
          <div className="grid grid-cols-1 items-center gap-10 p-7 sm:p-12 lg:grid-cols-12 lg:p-16">
         
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#17243D] sm:text-5xl lg:text-[3.35rem]">
                Ready to Transform{" "}
                <span className="relative inline-block text-[#9E7B2F]">
                  Your Space?
                  <span className="mt-1 block h-1.5 w-24 rounded-full bg-[#DDBE70]" />
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base md:text-lg">
                Find beautiful furniture that fits your style, space and budget.
                Rent what you love and create a home you will enjoy—without the
                long-term commitment.
              </p>

              {/* Action Row */}
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  to="/furniture"
                  className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-[#17243D] px-8 py-4 text-sm font-bold text-[#DDBE70] shadow-[0_12px_28px_-6px_rgba(23,36,61,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#223354] sm:text-base"
                >
                  <span>Explore Furniture</span>
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/wishlist"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#CBD5E1] bg-white px-8 py-4 text-sm font-semibold text-[#17243D] transition-all duration-300 hover:border-[#DDBE70] hover:bg-[#FAF4E4] sm:text-base"
                >
                  <span>View Wishlist</span>
                </Link>
              </div>
            </div>

        
            <div className="lg:col-span-5">
              <div className="relative rounded-[2rem] border border-[#DFD2B0] bg-white p-7 shadow-[0_16px_40px_-12px_rgba(23,36,61,0.1)] sm:p-8">
                {/* Floating Top-Right Sofa Emblem Badge */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9E7B2F]">
                      FurniRent Experience
                    </span>
                    <h3 className="mt-1 text-xl font-extrabold text-[#17243D]">
                      Designed Around You
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#17243D] text-[#DDBE70] shadow-md">
                    <Sofa size={26} />
                  </div>
                </div>

                {/* Horizontal Metric / Highlight Strip */}
                <div className="grid grid-cols-3 divide-x divide-[#ECE6D8] rounded-2xl border border-[#ECE6D8] bg-[#FAF7F0] py-3.5 text-center">
                  <div>
                    <p className="text-base font-extrabold text-[#17243D]">
                      7 - 90d
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A6A4F]">
                      Plans
                    </p>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[#17243D]">
                      48h
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A6A4F]">
                      Delivery
                    </p>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[#17243D]">
                      Free
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A6A4F]">
                      Setup
                    </p>
                  </div>
                </div>

           
                <div className="mt-6 space-y-3.5 pt-1">
                  <div className="flex items-center gap-3 text-sm font-medium text-[#2D3B52]">
                    <RefreshCw size={16} className="shrink-0 text-[#9E7B2F]" />
                    <span>Flexible rental plans—swap or extend anytime</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm font-medium text-[#2D3B52]">
                    <ShieldCheck size={16} className="shrink-0 text-[#17243D]" />
                    <span>Sanitized, studio-grade quality furniture</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm font-medium text-[#2D3B52]">
                    <Truck size={16} className="shrink-0 text-[#9E7B2F]" />
                    <span>Doorstep delivery with full room placement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCTA;









































































