
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiPackage,
  FiShoppingCart,
  FiHeart,
  FiCheck,
} from "react-icons/fi";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { addToCart } from "../../store/slice/cart.slice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../store/slice/wishlist.slice";

import { getProductImageUrl } from "../../services/helper/api-functions/user/product.function";

import type { UserProduct } from "../../types/interface/User/Furniture.interface";
import type { CartItem } from "../../types/interface/User/Cart.interface";
import type { WishlistItem } from "../../types/interface/User/Wishlist.interface";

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
    (state) => state.auth.isAuthenticate
  );

  const userId = user?.$id;

  const cartItems = useAppSelector(
    (state) => state.cart.cartByUser[userId ?? ""] ?? EMPTY_CART
  );

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.wishlistByUser[userId ?? ""] ?? EMPTY_WISHLIST
  );

  const isInCart = cartItems.some(
    (cartItem) => cartItem.furnitureId === item.$id
  );

  const isInWishlist = wishlistItems.some(
    (wishlistItem) => wishlistItem.furnitureId === item.$id
  );

  const isAvailable = item.isAvailable && item.stock > 0;

  const detailsPath = `/furniture/${item.$id}`;

  // Add to Cart
  const handleAddToCart = (
    event: React.MouseEvent<HTMLButtonElement>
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
      (cartItem) => cartItem.furnitureId === item.$id
    );

    if (existingItem && existingItem.quantity >= item.stock) {
      toast.error("Maximum available stock already added to cart.");
      return;
    }

    dispatch(
      addToCart({
        userId,
        furniture: item,
      })
    );

    toast.success(
      isInCart
        ? "Cart quantity updated successfully!"
        : "Furniture added to cart successfully!"
    );
  };

  // Add or Remove Wishlist
  const handleWishlist = (
    event: React.MouseEvent<HTMLButtonElement>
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
        })
      );

      toast.success("Removed from wishlist successfully!");
      return;
    }

    dispatch(
      addToWishlist({
        userId,
        furniture: item,
      })
    );

    toast.success("Added to wishlist successfully!");
  };

  return (
    <article className="group relative overflow-hidden rounded-[26px] border border-[#D8CCB8] bg-[#EAE2D4] shadow-[0_8px_28px_rgba(23,36,61,0.06)] transition-all duration-500 ease-out hover:border-[#B99B61] hover:shadow-[0_20px_45px_rgba(23,36,61,0.12)]">

      {/* Image Section */}
      <div className="relative m-2.5 overflow-hidden rounded-[21px] bg-[#DED3C1]">

        <Link
          to={detailsPath}
          className="relative block h-[270px] overflow-hidden sm:h-[290px]"
        >
          {item.image ? (
            <img
              src={getProductImageUrl(item.image)}
              alt={item.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#A1844D]">
              <FiPackage size={48} />
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#17243D]/45 to-transparent opacity-70" />

          {/* Category */}
          <span className="absolute left-4 top-4 rounded-full border border-[#D8CCB8] bg-[#F1EBDD]/95 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#243653] shadow-sm backdrop-blur-sm">
            {item.category ?? "Furniture"}
          </span>

          {/* Availability */}
          <span
            className={`absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] backdrop-blur-md ${
              isAvailable
                ? "bg-[#E8F0E5]/95 text-[#426B49]"
                : "bg-[#F7E6E2]/95 text-[#A34E42]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAvailable ? "bg-[#4F8756]" : "bg-[#B45A4C]"
              }`}
            />
            {isAvailable ? "Available" : "Unavailable"}
          </span>
        </Link>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-colors duration-300 ${
            isInWishlist
              ? "border-[#A47B2E] bg-[#A47B2E] text-white"
              : "border-[#D8CCB8] bg-[#F1EBDD] text-[#243653] hover:border-[#DDBE70] hover:bg-[#DDBE70] hover:text-[#17243D]"
          }`}
          title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <FiHeart
            size={18}
            className={isInWishlist ? "fill-current" : ""}
          />
        </button>
      </div>

      {/* Content */}
      <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6">

        {/* Product Name and Details Link */}
        <div className="flex items-start justify-between gap-3">

          <Link
            to={detailsPath}
            className="min-w-0 flex-1"
          >
            <h3 className="truncate text-xl font-semibold tracking-tight text-[#17243D] transition-colors duration-300 group-hover:text-[#A47B2E]">
              {item.name}
            </h3>
          </Link>

          {/* FIXED: Clickable Details Arrow */}
          <Link
            to={detailsPath}
            title="View Furniture Details"
            aria-label={`View details of ${item.name}`}
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D3C6B0] text-[#A1844D] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#17243D] hover:bg-[#17243D] hover:text-white"
          >
            <FiArrowUpRight size={17} />
          </Link>
        </div>

        {/* Description */}
        <Link to={detailsPath}>
          <p className="mt-3 min-h-[48px] line-clamp-2 text-[13px] leading-6 text-[#756F65]">
            {item.description}
          </p>
        </Link>

        {/* Price Section */}
        <div className="mt-5 flex items-end justify-between border-t border-[#D8CCB8] pt-4">

          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#947747]">
              Rental Price
            </span>

            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-[#17243D]">
                ₹{item.pricePerDay}
              </span>
              <span className="text-[11px] text-[#89847B]">
                / day
              </span>
            </div>

            {item.originalPrice > item.pricePerDay && (
              <span className="mt-1 block text-xs text-[#918879] line-through">
                ₹{item.originalPrice}
              </span>
            )}
          </div>

          {/* Stock Indicator */}
          <div className="mb-1 text-right">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8E8475]">
              Stock
            </span>
            <span className="mt-1 block text-sm font-bold text-[#34465D]">
              {item.stock} Units
            </span>
          </div>
        </div>

        {/* Cart Button */}
        {isInCart ? (
          <Link
            to="/cart"
            className="group/cart mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#B99B61] bg-[#DDD0B8] py-3.5 text-sm font-bold text-[#243653] transition-colors duration-300 hover:border-[#17243D] hover:bg-[#17243D] hover:text-white"
          >
            <FiShoppingCart size={17} />
            Go to Cart
            <FiArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover/cart:translate-x-1"
            />
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className="group/cart mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#17243D] bg-[#17243D] py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:border-[#B18C43] hover:bg-[#DDBE70] hover:text-[#17243D] disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-300 disabled:text-gray-500"
          >
            {isAvailable ? (
              <>
                <FiShoppingCart size={17} />
                Add to Cart
                <FiArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/cart:translate-x-1"
                />
              </>
            ) : (
              <>
                <FiCheck size={17} />
                Unavailable
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
};

export default FurnitureCard;
