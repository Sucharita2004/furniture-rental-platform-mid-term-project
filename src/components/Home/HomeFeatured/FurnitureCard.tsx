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

  const isAvailable = item.isAvailable && item.stock > 0;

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

    if (!isAvailable) {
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
    <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE3EE] bg-white shadow-[0_8px_24px_-12px_rgba(23,36,61,0.08)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#DDBE70] hover:bg-[#FFFDF9] hover:shadow-[0_24px_48px_-14px_rgba(23,36,61,0.18)] hover:ring-2 hover:ring-[#DDBE70]/35">
      <div>
        {/* Image Frame */}
        <div className="relative m-2.5 h-56 overflow-hidden rounded-2xl bg-[#EEF2F7]">
          <Link to={`/furniture/${item.$id}`} className="block h-full w-full">
            {item.image ? (
              <img
                src={getProductImageUrl(item.image)}
                alt={item.name}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src =
                    "/images/furniture-placeholder.png";
                }}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#9E7B2F]">
                <FiPackage size={36} />
                <span className="text-xs font-medium text-slate-400">
                  No image available
                </span>
              </div>
            )}

            {/* Subtle Hover Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17243D]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Link>

          {/* Category Pill */}
          <span className="absolute left-3 top-3 rounded-xl bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#17243D] shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#17243D] group-hover:text-[#DDBE70]">
            {item.category ?? "Furniture"}
          </span>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={handleWishlist}
            className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-all duration-200 hover:scale-105 ${
              isInWishlist
                ? "bg-[#17243D] text-[#DDBE70]"
                : "bg-white/95 text-[#17243D] hover:bg-[#17243D] hover:text-[#DDBE70]"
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
              size={16}
              className={isInWishlist ? "fill-current" : ""}
            />
          </button>

    
          <Link
            to={`/furniture/${item.$id}`}
            className="absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-xl bg-[#17243D]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#DDBE70] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#17243D]"
          >
            <span>Details</span>
            <FiArrowUpRight size={13} />
          </Link>
        </div>

        {/* Content Body */}
        <div className="px-5 pb-3 pt-2">
          <Link to={`/furniture/${item.$id}`} className="block">
            <h3 className="truncate text-lg font-bold tracking-tight text-[#17243D] transition-colors duration-200 group-hover:text-[#9E7B2F]">
              {item.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-500">
              {item.description}
            </p>
          </Link>
        </div>
      </div>

      {/* Price & Action Footer */}
      <div className="px-5 pb-5">
        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 transition-colors duration-300 group-hover:border-[#E5D9B8]/70">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-[#17243D]">
                ₹{item.pricePerDay}
              </span>
              <span className="text-xs font-medium text-slate-400">
                / day
              </span>
            </div>

            {item.originalPrice > item.pricePerDay && (
              <span className="text-[11px] text-slate-400 line-through">
                ₹{item.originalPrice}
              </span>
            )}
          </div>

          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors duration-300 ${
              isAvailable
                ? "bg-[#FAF4E4] text-[#8A6924] group-hover:bg-[#F3E6C3]"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {isAvailable ? `${item.stock} in stock` : "Out of stock"}
          </span>
        </div>

       
        {isInCart ? (
          <Link
            to="/cart"
            className="group/btn relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#C9A84C] bg-[#DDBE70] py-3 text-sm font-bold text-[#17243D] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#17243D] hover:bg-[#17243D] hover:text-[#DDBE70] hover:shadow-[0_10px_22px_-6px_rgba(23,36,61,0.35)] active:translate-y-0"
          >
            <FiShoppingCart
              size={16}
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
            />
            <span>Go to Cart</span>
            <FiArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className="group/btn relative mt-4 flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#17243D] bg-[#17243D] py-3 text-sm font-bold text-[#DDBE70] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A84C] hover:bg-[#DDBE70] hover:text-[#17243D] hover:shadow-[0_10px_22px_-6px_rgba(221,190,112,0.55)] active:translate-y-0 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:hover:translate-y-0"
          >
            {/* Subtle Sliding Shine Sweep */}
            {isAvailable && (
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
            )}

            <FiShoppingCart
              size={16}
              className="transition-transform duration-300 group-hover/btn:-rotate-6 group-hover/btn:scale-110"
            />
            <span>{isAvailable ? "Add to Cart" : "Unavailable"}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default FurnitureCard;