import { useEffect } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { getAllAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";

import CategoryCard from "./CategoryCard";

const HomeCategories = () => {
  const dispatch = useAppDispatch();

  const { allCategories, allCategoriesLoading, allCategoriesError } =
    useAppSelector((state) => state.category);

  useEffect(() => {
    if (!allCategories.length) {
      dispatch(getAllAdminCategoriesThunk());
    }
  }, [dispatch, allCategories.length]);

  const publishedCategories = allCategories.filter(
    (category) => category.isPublished,
  );

  return (
    <section className="w-full bg-[#FFF9FA] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDBE70]/40 bg-[#DDBE70]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A98232]">
              <Sparkles size={12} />
              Explore Collection
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#17243D] sm:text-3xl md:text-4xl">
              Shop by Category
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base md:mx-0">
              Find the perfect furniture for every room in your home. Choose a
              category and explore flexible rental collections.
            </p>
          </div>

          <Link
            to="/furniture"
            className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#E6CB82] to-[#CFA94E] px-6 py-3 text-sm font-bold text-[#17243D] shadow-[0_8px_20px_rgba(207,169,78,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#17243D] hover:to-[#17243D] hover:text-[#DDBE70] hover:shadow-[0_10px_24px_rgba(23,36,61,0.22)] sm:inline-flex"
          >
            View All Furniture
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Category Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {allCategoriesLoading ? (
            Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[410px] w-full animate-pulse rounded-[2.25rem] border border-[#E9E5DC] bg-slate-200/70 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="h-7 w-28 rounded-full bg-slate-300/80" />
                  <div className="h-11 w-11 rounded-2xl bg-slate-300/80" />
                </div>
                <div className="mt-60 h-24 w-full rounded-2xl bg-slate-300/80" />
              </div>
            ))
          ) : allCategoriesError ? (
            <div className="col-span-full rounded-2xl border border-red-200 bg-red-50/70 py-10 text-center text-sm font-medium text-red-600">
              {allCategoriesError}
            </div>
          ) : publishedCategories.length > 0 ? (
            publishedCategories.map((category) => (
              <CategoryCard key={category.$id} category={category} />
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-[#E9E5DC] bg-white py-12 text-center text-sm text-slate-500">
              No categories available at the moment.
            </div>
          )}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            to="/furniture"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E6CB82] to-[#CFA94E] px-6 py-3 text-sm font-bold text-[#17243D] shadow-[0_8px_20px_rgba(207,169,78,0.3)] transition-all duration-300 hover:from-[#17243D] hover:to-[#17243D] hover:text-[#DDBE70]"
          >
            View All Furniture
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeCategories;