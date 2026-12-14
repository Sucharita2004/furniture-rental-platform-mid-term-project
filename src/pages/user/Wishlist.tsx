import {
  FiHeart,
  FiShoppingBag,
  FiTrash2,
  FiArrowRight,
  FiPackage,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { removeFromWishlist } from "../../store/slice/wishlist.slice";
import { addToCart } from "../../store/slice/cart.slice";

import { getProductImageUrl } from "../../services/helper/api-functions/user/product.function";

import type { WishlistItem } from "../../types/interface/User/Wishlist.interface";
import UserAccountSidebar from "../../components/User/account/UserAccountSidebar";

const EMPTY_WISHLIST: WishlistItem[] = [];

const Wishlist = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.$id;

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.wishlistByUser[userId ?? ""] ?? EMPTY_WISHLIST,
  );

  const handleRemoveWishlist = (furnitureId: string) => {
    if (!userId) return;

    dispatch(
      removeFromWishlist({
        userId,
        furnitureId,
      }),
    );

    toast.success("Furniture removed from wishlist!");
  };

  const handleAddToCart = (item: WishlistItem) => {
    if (!userId) {
      toast.error("Please login to add furniture to your cart.");
      return;
    }

    if (!item.isAvailable || item.stock <= 0) {
      toast.error("This furniture is currently unavailable.");
      return;
    }

    dispatch(
      addToCart({
        userId,
        furniture: {
          $id: item.furnitureId,
          name: item.name,
          description: item.description,
          categoryId: item.categoryId,
          pricePerDay: item.pricePerDay,
          originalPrice: item.originalPrice,
          image: item.image,
          stock: item.stock,
          isAvailable: item.isAvailable,
        },
      }),
    );

    toast.success("Furniture added to cart successfully!");
  };

  return (
    <div className="min-h-screen bg-[#FFF9FA]">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#435B7A] py-10">
        <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-[#DDBE70]/15 blur-3xl" />
        <div className="absolute -bottom-40 left-10 w-80 h-80 rounded-full bg-[#3D5C88]/40 blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 py-16 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-5">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#DDBE70] shadow-lg">
                  <FiHeart
                    size={20}
                    className="text-[#17243D]"
                    fill="currentColor"
                  />
                </div>

                <span className="text-[#DDBE70] text-sm font-semibold uppercase tracking-[0.25em]">
                  Your Personal Collection
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Things You
                <br />
                <span className="text-[#DDBE70]">Love & Save</span>
              </h1>

              <p className="text-gray-300 mt-5 text-base md:text-lg leading-relaxed max-w-xl">
                Keep your favorite furniture close. Your saved pieces are
                waiting for the perfect moment to become part of your space.
              </p>

              <div className="flex items-center gap-3 mt-7">
                <div className="w-12 h-[2px] bg-[#DDBE70]" />
                <span className="text-gray-400 text-sm">
                  Find your perfect furniture
                </span>
              </div>
            </div>

            {/* Wishlist Counter */}
            <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-4 rounded-full border border-[#DDBE70]/20" />
              <div className="absolute inset-10 rounded-full border border-[#DDBE70]/30" />

              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-[#DDBE70] flex flex-col items-center justify-center shadow-2xl">
                <FiHeart
                  size={48}
                  className="text-[#17243D] mb-2"
                  fill="currentColor"
                />

                <span className="text-[#17243D] text-3xl font-bold">
                  {wishlistItems.length}
                </span>

                <span className="text-[#17243D]/70 text-xs font-semibold uppercase tracking-wider">
                  Saved Items
                </span>
              </div>

              <div className="absolute top-5 right-8 w-3 h-3 rounded-full bg-[#DDBE70]" />
              <div className="absolute bottom-8 left-5 w-2 h-2 rounded-full bg-[#DDBE70]/70" />
              <div className="absolute top-1/2 -right-2 w-2 h-2 rounded-full bg-white/40" />
            </div>
          </div>
        </div>
      </section>

      {/* Wishlist Content + Account Sidebar */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] items-start gap-6">
          <UserAccountSidebar />

          <div className="min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <p className="text-[#B08D3B] text-sm font-semibold uppercase tracking-wider">
                  Saved Items
                </p>

                <h2 className="text-3xl font-bold text-[#17243D] mt-1">
                  Your Favorite Furniture
                </h2>
              </div>

              <span className="px-4 py-2 rounded-full bg-[#17243D] text-white text-sm font-semibold">
                {wishlistItems.length} Items
              </span>
            </div>

            {/* Wishlist Cards */}
            {wishlistItems.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {wishlistItems.map((item) => (
                  <div
                    key={item.furnitureId}
                    className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* Image */}
                      <div className="relative sm:w-48 h-52 sm:h-auto overflow-hidden bg-gray-100">
                        <img
                          src={getProductImageUrl(item.image)}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition duration-500"
                        />

                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#DDBE70] text-[#17243D] text-xs font-bold">
                          Furniture
                        </span>
                      </div>

                      {/* Details */}
                      <div className="flex-1 p-5">
                        <div className="flex justify-between items-start gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-widest text-gray-400">
                              FurniRent Collection
                            </p>

                            <h3 className="text-xl font-bold text-[#17243D] mt-1">
                              {item.name}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveWishlist(item.furnitureId)
                            }
                            className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition"
                            title="Remove from wishlist"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>

                        <p className="text-sm text-gray-500 mt-3 line-clamp-2">
                          {item.description}
                        </p>

                        {/* Availability */}
                        <div className="flex items-center gap-2 mt-3">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              item.isAvailable && item.stock > 0
                                ? "bg-green-500"
                                : "bg-red-500"
                            }`}
                          />

                          <span
                            className={`text-xs font-semibold ${
                              item.isAvailable && item.stock > 0
                                ? "text-green-600"
                                : "text-red-500"
                            }`}
                          >
                            {item.isAvailable && item.stock > 0
                              ? "Available"
                              : "Currently Unavailable"}
                          </span>
                        </div>

                        {/* Price & Cart */}
                        <div className="flex items-center justify-between mt-5 gap-3">
                          <div>
                            <p className="text-xs text-gray-400">
                              Starting from
                            </p>

                            <p className="text-xl font-bold text-[#17243D]">
                              ₹{item.pricePerDay}
                              <span className="text-xs font-normal text-gray-400">
                                /day
                              </span>
                            </p>
                          </div>

                          <button
                            type="button"
                            disabled={!item.isAvailable || item.stock <= 0}
                            onClick={() => handleAddToCart(item)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17243D] text-white text-sm font-semibold hover:bg-[#DDBE70] hover:text-[#17243D] transition disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
                          >
                            <FiShoppingBag size={17} />
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty Wishlist */
              <div className="bg-white rounded-3xl border border-dashed border-gray-300 py-16 px-6 text-center">
                <div className="w-20 h-20 rounded-full bg-[#FFF4D8] flex items-center justify-center mx-auto mb-5">
                  <FiHeart size={36} className="text-[#B08D3B]" />
                </div>

                <h3 className="text-2xl font-bold text-[#17243D]">
                  Your Wishlist is Empty
                </h3>

                <p className="text-gray-500 mt-3 max-w-md mx-auto">
                  You haven't saved any furniture yet. Explore our collection
                  and add your favorite pieces here.
                </p>

                <Link
                  to="/furniture"
                  className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-xl bg-[#17243D] text-white font-semibold hover:bg-[#DDBE70] hover:text-[#17243D] transition"
                >
                  <FiPackage size={18} />
                  Explore Furniture
                  <FiArrowRight size={18} />
                </Link>
              </div>
            )}

            {/* Continue Shopping */}
            {wishlistItems.length > 0 && (
              <div className="mt-10 text-center">
                <Link
                  to="/furniture"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#17243D] text-[#17243D] font-semibold hover:bg-[#17243D] hover:text-white transition"
                >
                  Continue Shopping
                  <FiArrowRight size={18} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Wishlist;
