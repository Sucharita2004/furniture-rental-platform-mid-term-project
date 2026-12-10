import { useMemo } from "react";

import { useAppSelector } from "../../../hooks/useRedux";
import FurnitureCard from "../HomeFeatured/FurnitureCard";

const MostPopularFurniture = () => {
  const { products, isLoading, isError } = useAppSelector(
    (state) => state.product,
  );

  const categories = useAppSelector((state) => state.category.allCategories);

  const wishlistByUser = useAppSelector(
    (state) => state.wishlist.wishlistByUser,
  );

  const popularFurniture = useMemo(() => {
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

    return availableProducts
      .filter((item) => !excludedIds.has(item.$id))
      .sort((a, b) => {
        const wishlistDifference =
          (wishlistCount[b.$id] ?? 0) - (wishlistCount[a.$id] ?? 0);

        if (wishlistDifference !== 0) {
          return wishlistDifference;
        }

        return Number(b.pricePerDay) - Number(a.pricePerDay);
      })
      .slice(0, 4);
  }, [products, wishlistByUser]);

  if (isLoading) {
    return <p className="text-center py-10">Loading furniture...</p>;
  }

  if (isError) {
    return <p className="text-center py-10 text-red-500">{isError}</p>;
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-12 bg-[#F8F5EF]">
      <div className="text-center mb-10">
        <p className="text-[#B08D3B] font-semibold tracking-widest uppercase text-sm">
          Customer Favorites
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#17243D] mt-2">
          Most Popular Furniture
        </h2>
      </div>

      {popularFurniture.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularFurniture.map((item) => {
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
          More popular furniture coming soon.
        </p>
      )}
    </section>
  );
};

export default MostPopularFurniture;
