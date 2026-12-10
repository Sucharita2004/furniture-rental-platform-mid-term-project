
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiPackage,
  FiShoppingCart,
  FiHeart,
} from "react-icons/fi";
import { toast } from "sonner";

import type { UserProduct } from "../../../types/interface/User/Furniture.interface";
import type { CartItem } from "../../../types/interface/User/Cart.interface";
import type { WishlistItem } from "../../../types/interface/User/Wishlist.interface";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { addToCart } from "../../../store/slice/cart.slice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../../store/slice/wishlist.slice";

import { getProductImageUrl } from "../../../services/helper/api-functions/user/product.function";

interface FurnitureCardProps {
  item: UserProduct & {
    category?: string;
  };
}

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: WishlistItem[] = [];

const FurnitureCard = ({ item }: FurnitureCardProps) => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticate = useAppSelector(
    (state) => state.auth.isAuthenticate,
  );

  const userId = user?.$id;

  const cartItems = useAppSelector(
    (state) => state.cart.cartByUser[userId ?? ""] ?? EMPTY_CART,
  );

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.wishlistByUser[userId ?? ""] ?? EMPTY_WISHLIST,
  );

  const isInCart = cartItems.some(
    (cartItem) => cartItem.furnitureId === item.$id,
  );

  const isInWishlist = wishlistItems.some(
    (wishlistItem) => wishlistItem.furnitureId === item.$id,
  );

  // Add to Cart
  const handleAddToCart = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticate || !userId) {
      toast.error("Please login to add furniture to your cart.");
      return;
    }

    if (!item.isAvailable || item.stock <= 0) {
      toast.error("This furniture is currently unavailable.");
      return;
    }

    const existingItem = cartItems.find(
      (cartItem) => cartItem.furnitureId === item.$id,
    );

    if (existingItem && existingItem.quantity >= item.stock) {
      toast.error("Maximum available stock already added to cart.");
      return;
    }

    dispatch(
      addToCart({
        userId,
        furniture: item,
      }),
    );

    toast.success(
      isInCart
        ? "Cart quantity updated successfully!"
        : "Furniture added to cart successfully!",
    );
  };

  // Add or Remove from Wishlist
  const handleWishlist = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticate || !userId) {
      toast.error("Please login to add furniture to wishlist.");
      return;
    }

    if (isInWishlist) {
      dispatch(
        removeFromWishlist({
          userId,
          furnitureId: item.$id,
        }),
      );

      toast.success("Removed from wishlist successfully!");
      return;
    }

    dispatch(
      addToWishlist({
        userId,
        furniture: item,
      }),
    );

    toast.success("Added to wishlist successfully!");
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#EEE8DC] hover:border-[#DDBE70] hover:shadow-xl transition-all duration-300">

      {/* Furniture Image */}
      <div className="relative h-64 overflow-hidden bg-[#F2EEE5]">
        {item.image ? (
          <img
            src={getProductImageUrl(item.image)}
            alt={item.name}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "/images/furniture-placeholder.png";
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#B08D3B]">
            <FiPackage size={42} />
            <span className="text-xs text-gray-500">
              Image not available
            </span>
          </div>
        )}

        {/* Category */}
        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/95 text-[#17243D] text-xs font-semibold">
          {item.category ?? "Furniture"}
        </span>

        {/* Availability */}
        <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#17243D] text-[#DDBE70] text-xs font-semibold">
          {item.isAvailable && item.stock > 0
            ? "Available"
            : "Unavailable"}
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          className={`absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
            isInWishlist
              ? "bg-[#A47B2E] text-white"
              : "bg-white text-[#17243D] hover:bg-[#DDBE70]"
          }`}
          title={
            isInWishlist
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          aria-label={
            isInWishlist
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <FiHeart
            size={19}
            className={isInWishlist ? "fill-current" : ""}
          />
        </button>
      </div>

      {/* Furniture Details */}
      <div className="p-5">
        <Link to={`/furniture/${item.$id}`} className="block">
          <h3 className="text-lg font-bold text-[#17243D] truncate group-hover:text-[#A47B2E] transition">
            {item.name}
          </h3>

          <p className="text-sm text-gray-500 mt-2 leading-relaxed line-clamp-2 min-h-10">
            {item.description}
          </p>
        </Link>

        {/* Price */}
        <div className="flex items-end justify-between mt-5 pt-4 border-t border-[#F0ECE3]">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-[#17243D]">
                ₹{item.pricePerDay}
              </span>

              <span className="text-xs text-gray-500">
                / day
              </span>
            </div>

            {item.originalPrice > item.pricePerDay && (
              <span className="text-xs text-gray-400 line-through">
                ₹{item.originalPrice}
              </span>
            )}
          </div>

          <Link
            to={`/furniture/${item.$id}`}
            className="flex items-center gap-1 text-sm font-semibold text-[#A47B2E] hover:text-[#17243D] transition"
          >
            View Details
            <FiArrowUpRight size={17} />
          </Link>
        </div>

        {/* Stock */}
        <div className="mt-3 text-xs text-gray-500">
          Stock: {item.stock}
        </div>

        {/* Cart Button */}
        {isInCart ? (
          <Link
            to="/cart"
            className="mt-4 w-full flex items-center justify-center gap-2 bg-[#DDBE70] text-[#17243D] py-3 rounded-xl font-semibold text-sm hover:bg-[#C9A94F] transition-all duration-200"
          >
            <FiShoppingCart size={17} />
            Go to Cart
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!item.isAvailable || item.stock <= 0}
            className="mt-4 w-full flex items-center justify-center gap-2 bg-[#17243D] text-[#DDBE70] py-3 rounded-xl font-semibold text-sm hover:bg-[#263957] transition-all duration-200 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            <FiShoppingCart size={17} />

            {!item.isAvailable || item.stock <= 0
              ? "Unavailable"
              : "Add to Cart"}
          </button>
        )}
      </div>
    </div>
  );
};

export default FurnitureCard;
