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

  useEffect(() => {
    dispatch(getProductThunk());
    dispatch(getAllAdminCategoriesThunk());
  }, [dispatch]);

  const categories = useAppSelector((state) => state.category.allCategories);

  const filteredFurniture = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter((item) => item.categoryId === selectedCategory);
    }

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();

      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search),
      );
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
    <div className="min-h-screen bg-[#FFF9FA]">
      <FurnitureBanner />

      <section className="max-w-7xl mx-auto px-6 py-10">
        <FurnitureSearch />

        <FurnitureListHeader />

        <FurnitureCategory />

        {isLoading ? (
          <div className="py-20 text-center">
            <div className="w-10 h-10 border-4 border-[#DDBE70] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-[#17243D] mt-4 font-medium">
              Loading furniture...
            </p>
          </div>
        ) : isError ? (
          <div className="py-20 text-center">
            <p className="text-red-500 mb-4">{isError}</p>

            <button
              onClick={() => dispatch(getProductThunk())}
              className="px-5 py-2.5 rounded-lg bg-[#17243D] text-white"
            >
              Try Again
            </button>
          </div>
        ) : filteredFurniture.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-[#EEE8DC]">
            <h3 className="text-xl font-bold text-[#17243D]">
              No Furniture Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try changing your search or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFurniture.map((item) => (
              <FurnitureCard
                key={item.$id}
                item={{
                  ...item,
                  category:
                    categories.find(
                      (category) => category.$id === item.categoryId,
                    )?.name ?? "Uncategorized",
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default FurnitureList;
