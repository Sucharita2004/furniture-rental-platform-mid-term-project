import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FiTrendingUp,
  FiArrowRight,
  FiHeart,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "./MostPopularFurniture.css";

import { useAppSelector } from "../../../hooks/useRedux";
import FurnitureCard from "../HomeFeatured/FurnitureCard";

const MostPopularFurniture = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  const { products, isLoading, isError } = useAppSelector(
    (state) => state.product,
  );

  const categories = useAppSelector((state) => state.category.allCategories);

  const wishlistByUser = useAppSelector(
    (state) => state.wishlist.wishlistByUser,
  );

  
  const { popularFurniture, wishlistCountMap } = useMemo(() => {
    const wishlistCount: Record<string, number> = {};

    Object.values(wishlistByUser).forEach((wishlist) => {
      wishlist.forEach((item) => {
        wishlistCount[item.furnitureId] =
          (wishlistCount[item.furnitureId] ?? 0) + 1;
      });
    });

    const availableProducts = products.filter(
      (item) => item.isPublished === true && item.isAvailable === true,
    );

    const latestProducts = [...availableProducts]
      .sort(
        (a, b) =>
          new Date(b.$createdAt ?? 0).getTime() -
          new Date(a.$createdAt ?? 0).getTime(),
      )
      .slice(0, 4);

    const featuredProducts = [...availableProducts]
      .filter(
        (item) => !latestProducts.some((latest) => latest.$id === item.$id),
      )
      .slice(0, 4);

    const excludedIds = new Set([
      ...latestProducts.map((item) => item.$id),
      ...featuredProducts.map((item) => item.$id),
    ]);

    const sortedPopular = availableProducts
      .filter((item) => !excludedIds.has(item.$id))
      .sort((a, b) => {
        const wishlistDifference =
          (wishlistCount[b.$id] ?? 0) - (wishlistCount[a.$id] ?? 0);

        if (wishlistDifference !== 0) {
          return wishlistDifference;
        }

        return Number(b.pricePerDay) - Number(a.pricePerDay);
      });

    return {
      popularFurniture: sortedPopular,
      wishlistCountMap: wishlistCount,
    };
  }, [products, wishlistByUser]);

 
  const displayFurniture = useMemo(() => {
    if (popularFurniture.length <= 1) {
      return popularFurniture;
    }

    return [...popularFurniture, ...popularFurniture, ...popularFurniture];
  }, [popularFurniture]);

  const handlePrev = () => {
    swiperRef.current?.slidePrev(600);
  };

  const handleNext = () => {
    swiperRef.current?.slideNext(600);
  };

  if (isError) {
    return (
      <section className="bg-[#FAF6EE] px-4 py-16 text-center">
        <p className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 px-6 py-4 text-sm font-medium text-red-600">
          {isError}
        </p>
      </section>
    );
  }

  return (
    <section className="w-full border-y border-[#EAE1CE] bg-[#FAF6EE] px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#E5DBC6] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD2B0] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A6924] shadow-sm">
              <FiTrendingUp size={13} className="text-[#9E7B2F]" />
              <span>Customer Favorites</span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#17243D] sm:text-4xl">
              Most Popular Furniture
            </h2>

            <p className="mt-1.5 text-sm text-[#5C6675]">
              Top-wishlisted and highest-demand pieces loved by FurniRent homes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Slider Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={popularFurniture.length <= 1}
                aria-label="Previous furniture"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8C9A9] bg-white text-[#17243D] shadow-sm transition-all duration-300 hover:border-[#17243D] hover:bg-[#17243D] hover:text-[#DDBE70] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={21} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={popularFurniture.length <= 1}
                aria-label="Next furniture"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8C9A9] bg-white text-[#17243D] shadow-sm transition-all duration-300 hover:border-[#17243D] hover:bg-[#17243D] hover:text-[#DDBE70] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight size={21} />
              </button>
            </div>

            <Link
              to="/furniture"
              className="group inline-flex w-fit items-center gap-2.5 rounded-xl border border-[#17243D] bg-[#17243D] px-5 py-3 text-sm font-bold text-[#DDBE70] shadow-[0_8px_20px_-6px_rgba(23,36,61,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A84C] hover:bg-[#DDBE70] hover:text-[#17243D]"
            >
              <span>Browse All Favorites</span>

              <FiArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Loading Skeleton */}
        {isLoading && products.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse overflow-hidden rounded-3xl border border-[#E5DBC6] bg-white p-4"
              >
                <div className="mb-3 h-6 w-24 rounded-lg bg-[#F1E9D8]" />
                <div className="h-56 rounded-2xl bg-slate-200" />
                <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
                <div className="mt-2 h-4 w-full rounded bg-slate-100" />
                <div className="mt-6 h-10 w-full rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        ) : popularFurniture.length > 0 ? (
          <div className="popular-furniture-slider">
            <Swiper
              modules={[Autoplay, FreeMode]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;

                if (displayFurniture.length > 1) {
                  swiper.autoplay.start();
                }
              }}
              onBeforeDestroy={() => {
                swiperRef.current = null;
              }}
              loop={displayFurniture.length > 1}
              loopAdditionalSlides={displayFurniture.length}
              loopPreventsSliding={false}
              speed={6000}
              autoplay={
                displayFurniture.length > 1
                  ? {
                      delay: 0,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: false,
                      waitForTransition: true,
                    }
                  : false
              }
              freeMode={{
                enabled: true,
                momentum: false,
                sticky: false,
              }}
              allowTouchMove={false}
              grabCursor={false}
              slidesPerView={1.15}
              slidesPerGroup={1}
              spaceBetween={16}
              breakpoints={{
                480: {
                  slidesPerView: 1.5,
                  spaceBetween: 18,
                },
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                900: {
                  slidesPerView: 3,
                  spaceBetween: 22,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="popular-furniture-swiper"
            >
              {displayFurniture.map((item, index) => {
                const category = categories.find(
                  (cat) => cat.$id === item.categoryId,
                );

                const saves = wishlistCountMap[item.$id] ?? 0;

                const rank = (index % popularFurniture.length) + 1;

                return (
                  <SwiperSlide key={`${item.$id}-${index}`}>
                    <div className="flex h-full flex-col">
                      <div className="mb-2.5 flex items-center justify-between px-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-extrabold tracking-wider uppercase ${
                            rank === 1
                              ? "bg-[#17243D] text-[#DDBE70] shadow-sm"
                              : "border border-[#DFD2B0] bg-white text-[#17243D]"
                          }`}
                        >
                          <span>#{rank}</span>
                          <span>{rank === 1 ? "Top Pick" : "Trending"}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A6A4F]">
                          <FiHeart size={12} className="text-[#9E7B2F]" />
                          {saves > 0 ? `${saves} saved` : "Popular choice"}
                        </span>
                      </div>

                      <div className="flex-1">
                        <FurnitureCard
                          item={{
                            ...item,
                            category: category?.name ?? "Furniture",
                          }}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#E5DBC6] bg-white py-14 text-center">
            <p className="text-sm font-medium text-slate-500">
              More popular furniture coming soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MostPopularFurniture;
