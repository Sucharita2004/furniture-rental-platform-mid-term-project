
import { useMemo } from "react";

import { useAppSelector } from "../../../hooks/useRedux";
import FurnitureCard from "./FurnitureCard";

const HomeFeatured = () => {
  const { products, isLoading, isError } = useAppSelector(
    (state) => state.product,
  );

  const categories = useAppSelector(
    (state) => state.category.allCategories,
  );

  const featuredFurniture = useMemo(() => {
    const availableFurniture = products
      .filter(
        (item) =>
          item.isPublished === true &&
          item.isAvailable === true,
      )
      .sort(
        (a, b) =>
          new Date(b.$createdAt ?? 0).getTime() -
          new Date(a.$createdAt ?? 0).getTime(),
      );

    // Exclude the latest 4 products
    return availableFurniture.slice(4, 8);
  }, [products]);

  if (isLoading && products.length === 0) {
    return (
      <p className="text-center py-10">
        Loading furniture...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-center py-10 text-red-500">
        {isError}
      </p>
    );
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-12 bg-white">
      <div className="text-center mb-10">
        <p className="text-[#B08D3B] font-semibold tracking-widest uppercase text-sm">
          Our Collection
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#17243D] mt-2">
          Featured Furniture
        </h2>
      </div>

      {featuredFurniture.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredFurniture.map((item) => {
            const category = categories.find(
              (category) => category.$id === item.categoryId,
            );

            return (
              <FurnitureCard
                key={item.$id}
                item={{
                  ...item,
                  category: category?.name ?? "Furniture",
                }}
              />
            );
          })}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          More featured furniture coming soon.
        </p>
      )}
    </section>
  );
};

export default HomeFeatured;
