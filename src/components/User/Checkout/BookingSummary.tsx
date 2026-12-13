
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiPackage,
  FiShield,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

import {
  storage,
  categoryBucketId,
} from "../../../lib/AppwriteClient";

const DELIVERY_CHARGE = 200;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const calculateDays = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00.000Z`);
  const end = new Date(`${endDate}T00:00:00.000Z`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    return 0;
  }

  return (
    Math.floor(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1
  );
};

const getFurnitureImageUrl = (image?: string) => {
  if (!image) return "/furnirent-logo.png";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("blob:") ||
    image.startsWith("data:")
  ) {
    return image;
  }

  try {
    return storage
      .getFileView(categoryBucketId, image)
      .toString();
  } catch {
    return "/furnirent-logo.png";
  }
};

const BookingSummary = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.$id ?? "";

  const items = useAppSelector(
    (state) => state.cart.cartByUser[userId] ?? []
  );

  const rentalDates = useAppSelector(
    (state) => state.checkout.rentalDates
  );

  const isSubmitting = useAppSelector(
    (state) => state.order.isSubmitting
  );

  const rentalItems = items.map((item) => {
    const dates = rentalDates[item.furnitureId];

    const totalDays = calculateDays(
      dates?.startDate ?? "",
      dates?.endDate ?? ""
    );

    const subtotal =
      item.pricePerDay * item.quantity * totalDays;

    return {
      ...item,
      totalDays,
      subtotal,
    };
  });

  const subtotal = rentalItems.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const totalAmount = subtotal + DELIVERY_CHARGE;

  const hasInvalidDates = rentalItems.some(
    (item) => item.totalDays <= 0
  );

  return (
    <aside className="h-fit overflow-hidden rounded-[24px] border border-[#EAE3D7] bg-white shadow-[0_12px_40px_rgba(23,36,61,0.05)] xl:sticky xl:top-24">
      <div className="bg-[#17243D] px-6 py-6 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#DDBE70]">
          Your Selection
        </p>

        <h2 className="mt-2 text-xl font-bold">
          Booking Summary
        </h2>

        <p className="mt-1 text-xs text-white/55">
          Review your furniture and rental cost.
        </p>
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Furniture Items
          </span>

          <span className="rounded-full bg-[#F1EBDD] px-3 py-1 text-xs font-bold text-[#A17C37]">
            {items.length} Items
          </span>
        </div>

        <div className="space-y-5">
          {rentalItems.map((item) => (
            <div key={item.furnitureId} className="flex gap-3">
              <div className="relative shrink-0">
                <img
                  src={getFurnitureImageUrl(item.image)}
                  alt={item.name}
                  onError={(event) => {
                    event.currentTarget.src = "/furnirent-logo.png";
                  }}
                  className="h-[66px] w-[66px] rounded-xl border border-[#EAE3D7] bg-[#FAF8F3] object-contain p-1"
                />

                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#17243D] px-1 text-[10px] font-bold text-white">
                  {item.quantity}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-[#17243D]">
                  {item.name}
                </h3>

                <p className="mt-1 text-[11px] text-slate-500">
                  {item.totalDays} days rental
                </p>

                <p className="mt-2 text-sm font-bold text-[#A17C37]">
                  {formatCurrency(item.subtotal)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="my-6 border-t border-dashed border-[#DDD5C7]" />

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">
              Rental Subtotal
            </span>

            <span className="font-semibold text-[#17243D]">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">
              Delivery Charge
            </span>

            <span className="font-semibold text-[#17243D]">
              {formatCurrency(DELIVERY_CHARGE)}
            </span>
          </div>
        </div>

        <div className="my-6 border-t border-dashed border-[#DDD5C7]" />

        <div className="rounded-2xl bg-[#F8F5EF] p-4">
          <p className="text-xs font-semibold text-slate-500">
            Total Booking Amount
          </p>

          <div className="mt-2 flex items-end justify-between gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#17243D]">
              {formatCurrency(totalAmount)}
            </span>

            <span className="mb-1 rounded-md bg-[#E8E0D0] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#92702F]">
              INR
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={
            isSubmitting ||
            hasInvalidDates ||
            items.length === 0
          }
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17243D] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#17243D]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#293C5B] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Confirming Booking...
            </>
          ) : (
            <>
              <FiPackage size={18} />
              Book Now
              <FiArrowRight size={17} />
            </>
          )}
        </button>

        <Link
          to="/cart"
          className="mt-4 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-500 transition hover:text-[#17243D]"
        >
          <FiArrowLeft size={15} />
          Return to Cart
        </Link>

        <div className="mt-5 flex items-center justify-center gap-2 border-t border-[#EAE3D7] pt-5 text-center">
          <FiShield className="text-[#A17C37]" size={14} />

          <span className="text-[10px] font-medium text-slate-400">
            Secure booking confirmation
          </span>
        </div>
      </div>
    </aside>
  );
};

export default BookingSummary;
