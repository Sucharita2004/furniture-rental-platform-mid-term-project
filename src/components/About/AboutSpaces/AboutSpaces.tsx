import { useEffect, useMemo } from "react";
import {
  ArrowUpRight,
  Layers3,
  Sparkles,
  Compass,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { getAllAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";
import { getCategoryImageUrl } from "../../../services/helper/api-functions/admin/category.function";

const AboutSpaces = () => {
  const dispatch = useAppDispatch();

  const { allCategories, isLoading } = useAppSelector(
    (state) => state.category
  );

  useEffect(() => {
    if (!allCategories.length) {
      dispatch(getAllAdminCategoriesThunk());
    }
  }, [dispatch, allCategories.length]);

  const spaces = useMemo(
    () =>
      allCategories
        .filter((category) => category.isPublished === true)
        .slice(0, 3),
    [allCategories]
  );

  return (
    <section className="relative overflow-hidden bg-[#F4F0E8] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Soft Ambient Glows */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#DDBE70]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-[500px] w-[500px] rounded-full bg-[#17243D]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="mb-16 flex flex-col items-center text-center lg:mb-24">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#A98A4D]/35 bg-[#FAF7F2] px-4 py-1.5 shadow-sm">
            <Sparkles size={13} className="text-[#A98A4D]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8B7546]">
              Curated Living Lookbook
            </span>
          </div>

          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#17243D] sm:text-5xl lg:text-6xl">
            Your space. Your story.{" "}
            <span className="mt-1 block font-serif font-normal italic text-[#A98A4D]">
              Crafted in every corner.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#59675B] sm:text-base">
            Every corner deserves a little character. Explore our signature
            architectural furniture collections designed to bring warmth,
            balance, and effortless style home.
          </p>
        </div>

        {/* Loading State */}
        {isLoading && spaces.length === 0 ? (
          <div className="grid gap-8 md:grid-cols-3">
            <div className="h-[460px] animate-pulse rounded-[2rem] bg-white/60 md:mt-12" />
            <div className="h-[520px] animate-pulse rounded-t-full rounded-b-[2rem] bg-white/60" />
            <div className="h-[460px] animate-pulse rounded-[2rem] bg-white/60 md:mt-12" />
          </div>
        ) : spaces.length > 0 ? (
          <>
            {/* Staggered Architectural Gallery */}
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3 lg:gap-10">
              {spaces.map((category, index) => {
                const isCenterArch = index === 1;

                return (
                  <Link
                    key={category.$id}
                    to={`/furniture?category=${category.$id}`}
                    className={`group relative block ${
                      isCenterArch ? "md:-mt-4" : "md:mt-12"
                    }`}
                  >
                    {/* Image Card Container */}
                    <div
                      className={`relative overflow-hidden bg-[#17243D] shadow-[0_20px_50px_rgba(23,36,61,0.12)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_rgba(23,36,61,0.22)] ${
                        isCenterArch
                          ? "h-[480px] rounded-t-[14rem] rounded-b-[2rem] sm:h-[530px]"
                          : "h-[430px] rounded-[2rem] sm:h-[470px]"
                      }`}
                    >
                      {/* Image */}
                      <img
                        src={getCategoryImageUrl(category.imageId)}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101B30] via-[#17243D]/35 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />

                      {/* Inner Decorative Gold Frame */}
                      <div
                        className={`pointer-events-none absolute inset-3 border border-[#DDBE70]/30 opacity-60 transition-all duration-500 group-hover:inset-4 group-hover:border-[#DDBE70]/70 group-hover:opacity-100 ${
                          isCenterArch
                            ? "rounded-t-[13.5rem] rounded-b-[1.5rem]"
                            : "rounded-[1.5rem]"
                        }`}
                      />

                      {/* Floating Top Action Button */}
                      <div
                        className={`absolute flex h-11 w-11 items-center justify-center rounded-full border border-[#DDBE70] bg-[#DDBE70] text-[#17243D] shadow-md transition-all duration-500 group-hover:rotate-45 group-hover:border-[#DDBE70] group-hover:bg-[#17243D] group-hover:text-[#DDBE70] ${
                          isCenterArch
                            ? "left-1/2 top-8 -translate-x-1/2"
                            : "right-7 top-7"
                        }`}
                      >
                        <ArrowUpRight size={19} />
                      </div>

                      {/* Bottom Content */}
                      <div
                        className={`absolute inset-x-0 bottom-0 p-7 sm:p-8 ${
                          isCenterArch ? "text-center" : "text-left"
                        }`}
                      >
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#DDBE70]">
                          {isCenterArch ? "Featured Sanctuary" : "Curated Space"}
                        </p>

                        <h3 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
                          {category.name}
                        </h3>

                        {/* Expandable Description on Hover */}
                        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 group-hover:mt-3 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                          <p
                            className={`overflow-hidden text-sm leading-6 text-white/80 ${
                              isCenterArch ? "mx-auto max-w-xs" : "max-w-xs"
                            }`}
                          >
                            {category.description ||
                              "Thoughtfully designed pieces that bring comfort and character to your home."}
                          </p>
                        </div>

                        {/* Bottom Explore Strip */}
                        <div
                          className={`mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#DDBE70] ${
                            isCenterArch ? "justify-center" : "justify-start"
                          }`}
                        >
                          <span>Discover Pieces</span>
                          <span className="h-px w-6 bg-[#DDBE70] transition-all duration-500 group-hover:w-12" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Bottom Editorial CTA */}
            <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-[#17243D]/10 bg-[#FAF7F2]/80 px-7 py-8 backdrop-blur-sm sm:flex-row sm:px-10">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#17243D] text-[#DDBE70] sm:flex">
                  <Compass size={22} strokeWidth={1.6} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B7546]">
                    Complete Catalogue
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#17243D]">
                    Make Room For Better Living.
                  </h3>
                </div>
              </div>

              <Link
                to="/furniture"
                className="group inline-flex items-center gap-3 rounded-full bg-[#17243D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#DDBE70] hover:text-[#17243D] hover:shadow-lg"
              >
                <span>Explore All Spaces</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </Link>
            </div>
          </>
        ) : (
          <div className="rounded-[2rem] border border-[#17243D]/10 bg-white/50 px-6 py-20 text-center">
            <Layers3 size={35} className="mx-auto mb-5 text-[#A98A4D]" />
            <h3 className="font-serif text-2xl font-semibold text-[#17243D]">
              Collections Coming Soon
            </h3>
            <p className="mt-3 text-sm text-[#59675B]">
              We are preparing beautiful collections for your space.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutSpaces;