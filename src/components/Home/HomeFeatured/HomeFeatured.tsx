import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiLayers,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { useAppSelector } from "../../../hooks/useRedux";
import FurnitureCard from "./FurnitureCard";

const HomeFeatured = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  const { products, isLoading, isError } = useAppSelector(
    (state) => state.product,
  );

  const categories = useAppSelector((state) => state.category.allCategories);

  const featuredFurniture = useMemo(() => {
    const availableFurniture = products
      .filter((item) => item.isPublished === true && item.isAvailable === true)
      .sort(
        (a, b) =>
          new Date(b.$createdAt ?? 0).getTime() -
          new Date(a.$createdAt ?? 0).getTime(),
      );

   
    return availableFurniture.slice(4);
  }, [products]);

  const canSlide = featuredFurniture.length > 4;

  if (isError) {
    return (
      <section className="bg-[#F6F8FB] px-4 py-16 text-center">
        <p className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 px-6 py-4 text-sm font-medium text-red-600">
          {isError}
        </p>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#F6F8FB] px-4 py-16 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#DCE3EE] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D9B8] bg-[#FAF4E4] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A6924]">
              <FiLayers size={13} />
              <span>Our Collection</span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#17243D] sm:text-4xl">
              Featured Furniture
            </h2>
          </div>

          <Link
            to="/furniture"
            className="group inline-flex w-fit items-center gap-2.5 rounded-xl border border-[#17243D] bg-[#17243D] px-6 py-3 text-sm font-bold text-[#DDBE70] shadow-[0_8px_20px_-6px_rgba(23,36,61,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A84C] hover:bg-[#DDBE70] hover:text-[#17243D]"
          >
            <span>Explore Full Catalog</span>

            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {isLoading && products.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse overflow-hidden rounded-3xl border border-[#DCE3EE] bg-white p-4"
              >
                <div className="h-56 rounded-2xl bg-slate-200" />

                <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />

                <div className="mt-2 h-4 w-full rounded bg-slate-100" />

                <div className="mt-6 h-10 w-full rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        ) : featuredFurniture.length > 0 ? (
          /* Furniture Swiper */
          <div className="relative px-0 sm:px-10">
            {/* Previous Button */}
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={!canSlide}
              aria-label="Previous furniture"
              className="absolute left-0 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDBE70] bg-[#17243D] text-xl text-[#DDBE70] shadow-lg transition-all duration-300 hover:bg-[#DDBE70] hover:text-[#17243D] disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
            >
              <FiChevronLeft />
            </button>

            <Swiper
              modules={[Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              slidesPerView={1}
              slidesPerGroup={1}
              spaceBetween={16}
              speed={700}
              loop={canSlide}
              watchOverflow
              autoplay={
                canSlide
                  ? {
                      delay: 3000,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
                  : false
              }
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 15,
                },
                600: {
                  slidesPerView: 2,
                  spaceBetween: 18,
                },
                900: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="w-full !pb-4"
            >
              {featuredFurniture.map((item) => {
                const category = categories.find(
                  (cat) => cat.$id === item.categoryId,
                );

                return (
                  <SwiperSlide key={item.$id} className="!h-auto">
                    <FurnitureCard
                      item={{
                        ...item,
                        category: category?.name ?? "Furniture",
                      }}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Next Button */}
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              disabled={!canSlide}
              aria-label="Next furniture"
              className="absolute right-0 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDBE70] bg-[#17243D] text-xl text-[#DDBE70] shadow-lg transition-all duration-300 hover:bg-[#DDBE70] hover:text-[#17243D] disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
            >
              <FiChevronRight />
            </button>
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-3xl border border-[#DCE3EE] bg-white py-14 text-center">
            <p className="text-sm font-medium text-slate-500">
              More featured furniture coming soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeFeatured;
