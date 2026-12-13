import { useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiPackage,
  FiShoppingBag,
  FiShield,
  FiTruck,
  FiClock,
  FiArrowUpRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { getProductThunk } from "../../../store/slice/user/product.slice";
import { getAllAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";
import { addToCart } from "../../../store/slice/cart.slice";
import { getProductImageUrl } from "../../../services/helper/api-functions/user/product.function";

const RENTAL_PLANS = [
  { label: "7 Days", days: 7 },
  { label: "15 Days", days: 15 },
  { label: "30 Days", days: 30 },
  { label: "90 Days", days: 90 },
];

const FurnitureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const daysLabelRef = useRef<HTMLSpanElement | null>(null);
  const totalAmountRef = useRef<HTMLSpanElement | null>(null);
  const planButtonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedDaysRef = useRef<number>(30);

  const { products, isLoading, isError } = useAppSelector(
    (state) => state.product
  );

  const categories = useAppSelector(
    (state) => state.category.allCategories
  );

  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticate = useAppSelector(
    (state) => state.auth.isAuthenticate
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
      (category) => category.$id === furniture?.categoryId
    )?.name ?? "Uncategorized";

  const isRentAvailable = Boolean(
    furniture?.isAvailable && furniture?.stock > 0
  );

  const handlePlanSelect = (days: number, activeIndex: number) => {
    if (!furniture) return;

    selectedDaysRef.current = days;

    if (daysLabelRef.current) {
      daysLabelRef.current.textContent = `${days} Days`;
    }

    if (totalAmountRef.current) {
      const total = furniture.pricePerDay * days;
      totalAmountRef.current.textContent = `₹${total.toLocaleString("en-IN")}`;
    }

    planButtonsRef.current.forEach((btn, idx) => {
      if (!btn) return;
      if (idx === activeIndex) {
        btn.className =
          "rounded-xl py-2 text-xs font-semibold transition bg-[#17243D] text-white";
      } else {
        btn.className =
          "rounded-xl py-2 text-xs font-semibold transition bg-[#F8F5EF] text-[#17243D]/75 hover:bg-[#EDE7DC]";
      }
    });
  };

  const handleRentFurniture = () => {
    if (!furniture) return;

    if (!isAuthenticate || !user?.$id) {
      toast.error("Please login your account to rent this furniture.");
      return;
    }

    if (!isRentAvailable) {
      toast.error("This furniture is currently unavailable.");
      return;
    }

    const days = selectedDaysRef.current;

    dispatch(
      addToCart({
        userId: user.$id,
        furniture,
      })
    );

    toast.success(`Proceeding to checkout for ${days} days rental!`);
    navigate("/checkout", {
      state: {
        furnitureId: furniture.$id,
        rentalDays: days,
        estimatedTotal: furniture.pricePerDay * days,
      },
    });
  };

  if (isLoading && !furniture) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#F8F5EF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-[3px] border-[#DDBE70]/40 border-t-[#17243D]" />
          <p className="text-sm text-[#59675B]">Preparing your space...</p>
        </div>
      </div>
    );
  }

  if (isError && !furniture) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#F8F5EF] p-6">
        <div className="max-w-sm rounded-3xl border border-[#17243D]/10 bg-white p-8 text-center">
          <FiPackage size={36} className="mx-auto text-[#A98A4D]" />
          <h2 className="mt-4 text-xl font-semibold text-[#17243D]">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-[#59675B]">{isError}</p>
          <button
            onClick={() => dispatch(getProductThunk())}
            className="mt-6 rounded-full bg-[#17243D] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#DDBE70] hover:text-[#17243D]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!furniture) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#F8F5EF] p-6">
        <div className="max-w-sm rounded-3xl border border-[#17243D]/10 bg-white p-8 text-center">
          <FiPackage size={38} className="mx-auto text-[#A98A4D]" />
          <h2 className="mt-4 text-xl font-semibold text-[#17243D]">
            Furniture Not Found
          </h2>
          <p className="mt-2 text-sm text-[#59675B]">
            This furniture may no longer be available.
          </p>
          <Link
            to="/furniture"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#17243D] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#DDBE70] hover:text-[#17243D]"
          >
            <FiArrowLeft size={15} />
            Back to Furniture
          </Link>
        </div>
      </div>
    );
  }

  const imageUrl = furniture.image ? getProductImageUrl(furniture.image) : null;

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#17243D]">
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
 
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/furniture"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#17243D]/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#17243D] shadow-sm transition-all duration-300 hover:border-[#DDBE70] hover:bg-[#17243D] hover:text-[#DDBE70]"
          >
            <FiArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>Back to Collection</span>
          </Link>

          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8B7546]">
            {categoryName}
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
       
          <div className="lg:sticky lg:top-8 lg:col-span-7">
            <div className="group relative rounded-[2rem] border border-[#DDBE70]/40 bg-[#EFE9DD] p-3 shadow-[0_20px_50px_rgba(23,36,61,0.08)] sm:p-4">
              <div className="relative overflow-hidden rounded-[1.4rem] bg-white">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={furniture.name}
                    className="h-[360px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:h-[480px] lg:h-[550px]"
                  />
                ) : (
                  <div className="grid h-[360px] place-items-center text-[#A98A4D] sm:h-[480px]">
                    <FiPackage size={48} />
                  </div>
                )}

                {/* Top-Left Pill */}
                <div className="absolute left-4 top-4 rounded-full border border-[#17243D]/15 bg-[#EAF0FB]/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#17243D]">
                    {categoryName}
                  </span>
                </div>

                {/* Top-Right Full View Button */}
                {imageUrl && (
                  <button
                    type="button"
                    onClick={() => dialogRef.current?.showModal()}
                    aria-label="View full image"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#17243D]/15 bg-[#EAF0FB]/90 text-[#17243D] shadow-sm backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-[#17243D] hover:text-[#DDBE70]"
                  >
                    <FiMaximize2 size={16} />
                  </button>
                )}

                {/* Bottom Adaptive Frosted Strip */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-[#17243D]/10 bg-white/80 px-4 py-2.5 text-[#17243D] shadow-sm backdrop-blur-md">
                  <span className="font-serif text-sm italic tracking-wide">
                    Curated Living Collection
                  </span>
                  <span className="rounded-full bg-[#DCE7FB] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#17243D]">
                    FurniRent
                  </span>
                </div>
              </div>
            </div>

            {/* Minimal Bottom Gallery Note */}
            <div className="mt-3.5 flex items-center justify-between px-3 text-[11px] text-[#8B7546]">
              <span className="flex items-center gap-2">
                <span className="h-px w-6 bg-[#A98A4D]" />
                Sanitized & quality inspected before delivery
              </span>
              <span className="font-serif italic">01 / 01</span>
            </div>
          </div>

        
          <div className="flex flex-col lg:col-span-5">
            {/* Status & Stock Line */}
            <div className="flex items-center gap-3 text-xs font-medium">
              <span
                className={`inline-flex items-center gap-1.5 ${
                  isRentAvailable ? "text-[#3B6341]" : "text-[#A34E42]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isRentAvailable ? "bg-[#47724D]" : "bg-[#A34E42]"
                  }`}
                />
                {isRentAvailable ? "In Stock" : "Out of Stock"}
              </span>

              <span className="text-[#17243D]/20">•</span>

              <span className="text-[#59675B]">
                {furniture.stock} {furniture.stock === 1 ? "unit" : "units"} available
              </span>
            </div>

            {/* Product Name */}
            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#17243D] sm:text-4xl">
              {furniture.name}
            </h1>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-2.5 border-b border-[#17243D]/10 pb-5">
              <span className="text-3xl font-bold text-[#17243D]">
                ₹{furniture.pricePerDay}
              </span>
              <span className="text-sm text-[#59675B]">/ day</span>

              {furniture.originalPrice > furniture.pricePerDay && (
                <span className="ml-1 text-sm text-[#59675B]/60 line-through">
                  ₹{furniture.originalPrice}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-5 text-sm leading-7 text-[#59675B]">
              {furniture.description}
            </p>

           
            <div className="mt-7 rounded-2xl border border-[#17243D]/10 bg-white p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#8B7546]">
                  Select Duration
                </span>
                <span ref={daysLabelRef} className="font-medium text-[#17243D]">
                  30 Days
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {RENTAL_PLANS.map((plan, index) => {
                  const isDefaultActive = plan.days === 30;
                  return (
                    <button
                      key={plan.days}
                      ref={(el) => {
                        planButtonsRef.current[index] = el;
                      }}
                      type="button"
                      onClick={() => handlePlanSelect(plan.days, index)}
                      className={`rounded-xl py-2 text-xs font-semibold transition ${
                        isDefaultActive
                          ? "bg-[#17243D] text-white"
                          : "bg-[#F8F5EF] text-[#17243D]/75 hover:bg-[#EDE7DC]"
                      }`}
                    >
                      {plan.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#17243D]/10 pt-3.5">
                <span className="text-xs text-[#59675B]">Estimated Total</span>
                <span
                  ref={totalAmountRef}
                  className="text-lg font-bold text-[#17243D]"
                >
                  ₹{(furniture.pricePerDay * 30).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Rent CTA Button */}
            <button
              type="button"
              onClick={handleRentFurniture}
              disabled={!isRentAvailable}
              className="group mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#17243D] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#DDBE70] hover:text-[#17243D] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
            >
              <FiShoppingBag size={17} />
              <span>
                {isRentAvailable
                  ? "Rent This Furniture"
                  : "Currently Unavailable"}
              </span>
              <FiArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

          
            <div className="mt-6 flex items-center justify-between border-t border-[#17243D]/10 pt-5 text-xs text-[#59675B]">
              <div className="flex items-center gap-1.5">
                <FiTruck size={15} className="text-[#A98A4D]" />
                <span>Doorstep Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiClock size={15} className="text-[#A98A4D]" />
                <span>Easy Extension</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiShield size={15} className="text-[#A98A4D]" />
                <span>Quality Checked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Native HTML Dialog Lightbox */}
      {imageUrl && (
        <dialog
          ref={dialogRef}
          onClick={() => dialogRef.current?.close()}
          className="m-auto max-h-[90vh] max-w-[90vw] rounded-2xl bg-transparent p-0 backdrop:bg-[#17243D]/90 backdrop:backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close preview"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#17243D]/80 text-white transition hover:bg-[#DDBE70] hover:text-[#17243D]"
            >
              <FiX size={18} />
            </button>

            <img
              src={imageUrl}
              alt={furniture.name}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </dialog>
      )}
    </main>
  );
};

export default FurnitureDetails;