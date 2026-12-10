
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiPackage, FiShoppingBag } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { getProductThunk } from "../../../store/slice/user/product.slice";
import { getAllAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";

import { getProductImageUrl } from "../../../services/helper/api-functions/user/product.function";

const FurnitureDetails = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const { products, isLoading, isError } = useAppSelector(
    (state) => state.product,
  );

  const categories = useAppSelector(
    (state) => state.category.allCategories,
  );

  useEffect(() => {
    if (products.length === 0) {
      dispatch(getProductThunk());
    }

    if (categories.length === 0) {
      dispatch(getAllAdminCategoriesThunk());
    }
  }, [dispatch, products.length, categories.length]);

  const furniture = products.find((item) => item.$id === id);

  const categoryName =
    categories.find(
      (category) => category.$id === furniture?.categoryId,
    )?.name ?? "Uncategorized";

  if (isLoading && !furniture) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#FFF9FA]">
        <p className="text-[#17243D] font-semibold">
          Loading furniture details...
        </p>
      </div>
    );
  }

  if (isError && !furniture) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#FFF9FA] p-6">
        <div className="text-center">
          <p className="text-red-500 mb-4">{isError}</p>

          <button
            onClick={() => dispatch(getProductThunk())}
            className="px-5 py-2.5 bg-[#17243D] text-white rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!furniture) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#FFF9FA] p-6">
        <div className="text-center">
          <FiPackage size={42} className="mx-auto text-[#B08D3B]" />

          <h2 className="text-2xl font-bold text-[#17243D] mt-4">
            Furniture Not Found
          </h2>

          <p className="text-gray-500 mt-2">
            This furniture may no longer be available.
          </p>

          <Link
            to="/furniture"
            className="inline-flex mt-6 px-5 py-3 bg-[#17243D] text-white rounded-xl"
          >
            Back to Furniture
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9FA]">
      <section className="max-w-7xl mx-auto px-6 py-10">
        <Link
          to="/furniture"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#17243D] hover:text-[#A47B2E] mb-8"
        >
          <FiArrowLeft />
          Back to Furniture
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl border border-[#EEE8DC] p-5 md:p-8">
          <div className="rounded-2xl overflow-hidden bg-[#F2EEE5] min-h-[320px]">
            {furniture.image ? (
              <img
                src={getProductImageUrl(furniture.image)}
                alt={furniture.name}
                className="w-full h-full min-h-[320px] max-h-[550px] object-cover"
              />
            ) : (
              <div className="min-h-[320px] grid place-items-center text-[#B08D3B]">
                <FiPackage size={55} />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center py-3">
            <span className="text-sm font-bold uppercase tracking-wider text-[#A47B2E]">
              {categoryName}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-[#17243D] mt-3">
              {furniture.name}
            </h1>

            <p className="text-gray-500 leading-7 mt-5">
              {furniture.description}
            </p>

            <div className="flex items-baseline gap-3 mt-7">
              <span className="text-3xl font-bold text-[#17243D]">
                ₹{furniture.pricePerDay}
              </span>

              <span className="text-gray-500">/ day</span>

              {furniture.originalPrice > furniture.pricePerDay && (
                <span className="text-gray-400 line-through">
                  ₹{furniture.originalPrice}
                </span>
              )}
            </div>

            <div className="mt-7 p-4 rounded-xl bg-[#F7F4EE] flex justify-between items-center">
              <span className="text-sm text-gray-600">
                Availability
              </span>

              <span className="text-sm font-bold text-green-700">
                {furniture.isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>

            <div className="mt-3 p-4 rounded-xl bg-[#F7F4EE] flex justify-between items-center">
              <span className="text-sm text-gray-600">
                Available Stock
              </span>

              <span className="text-sm font-bold text-[#17243D]">
                {furniture.stock}
              </span>
            </div>

            <button
              type="button"
              disabled={!furniture.isAvailable || furniture.stock <= 0}
              className="mt-7 w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#17243D] text-white font-semibold hover:bg-[#B08D3B] transition disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              <FiShoppingBag size={19} />
              Rent Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FurnitureDetails;
