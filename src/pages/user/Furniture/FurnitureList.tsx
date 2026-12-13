import { useEffect, useMemo } from "react";

import FurnitureBanner from "../../../components/Furniture/FurnitureBanner";
import FurnitureCategory from "../../../components/Furniture/FurnitureCategory";
import FurnitureListHeader from "../../../components/Furniture/FurnitureListHeader";
import FurnitureSearch from "../../../components/Furniture/FurnitureSearch";
import FurnitureCard from "../../../components/Furniture/FurnitureCard";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { getProductThunk } from "../../../store/slice/user/product.slice";
import { getAllAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";

const FurnitureList = () => {
  const dispatch = useAppDispatch();

  const { products, isLoading, isError, selectedCategory, searchTerm, sortBy } =
    useAppSelector((state) => state.product);

  const categories = useAppSelector((state) => state.category.allCategories);

  useEffect(() => {
    dispatch(getProductThunk());
    dispatch(getAllAdminCategoriesThunk());
  }, [dispatch]);

  const filteredFurniture = useMemo(() => {
    let result = [...products];

    const search = searchTerm.trim().toLowerCase();

    if (search) {
      result = result.filter((item) => {
        const furnitureName = (item.name ?? "").toLowerCase();
        const furnitureDescription = (item.description ?? "").toLowerCase();

        return (
          furnitureName.includes(search) ||
          furnitureDescription.includes(search)
        );
      });
    }

    if (selectedCategory !== "All") {
      result = result.filter((item) => item.categoryId === selectedCategory);
    }

    if (sortBy === "priceLow") {
      result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === "priceHigh") {
      result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort(
        (a, b) =>
          new Date(b.$createdAt ?? 0).getTime() -
          new Date(a.$createdAt ?? 0).getTime(),
      );
    }

    return result;
  }, [products, selectedCategory, searchTerm, sortBy]);

  return (
    <main className="min-h-screen w-full bg-[#FFF9FA]">
      {/* Furniture Banner */}
      <FurnitureBanner />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search */}
        <FurnitureSearch />

        {/* List Header */}
        <FurnitureListHeader />

        {/* Category Filter */}
        <FurnitureCategory />

        {/* Loading */}
        {isLoading ? (
          <div className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DDBE70] border-t-transparent" />

            <p className="mt-4 font-medium text-[#17243D]">
              Loading furniture...
            </p>
          </div>
        ) : isError ? (
          <div className="py-20 text-center">
            <p className="mb-4 text-red-500">{isError}</p>

            <button
              type="button"
              onClick={() => dispatch(getProductThunk())}
              className="rounded-lg bg-[#17243D] px-5 py-2.5 text-white transition hover:bg-[#263957]"
            >
              Try Again
            </button>
          </div>
        ) : filteredFurniture.length === 0 ? (
          <div className="rounded-2xl border border-[#EEE8DC] bg-white py-20 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#DDBE70]/15">
              <span className="text-2xl text-[#B18C43]">?</span>
            </div>

            <h3 className="text-xl font-bold text-[#17243D]">
              No Furniture Found
            </h3>

            <p className="mt-2 text-gray-500">
              Try changing your search or category.
            </p>
          </div>
        ) : (
          <>
            {/* Result Count */}
            <p className="mb-5 text-sm text-gray-500">
              Showing
              <span className="font-semibold text-[#17243D]">
                {filteredFurniture.length}
              </span>
              furniture items
            </p>

            {/* Furniture Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredFurniture.map((item) => {
                const category = categories.find(
                  (category) => category.$id === item.categoryId,
                );

                return (
                  <FurnitureCard
                    key={item.$id}
                    item={{
                      ...item,
                      category: category?.name ?? "Uncategorized",
                    }}
                  />
                );
              })}
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default FurnitureList;
