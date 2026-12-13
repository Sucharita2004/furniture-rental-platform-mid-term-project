import { FiPackage } from "react-icons/fi";
import { useAppSelector } from "../../../hooks/useRedux";

const CheckoutHeader = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.$id ?? "";

  const cartItems = useAppSelector(
    (state) => state.cart.cartByUser[userId] ?? [],
  );

  const itemCount = cartItems.length;

  return (
    <div className="relative mb-9 overflow-hidden rounded-[28px] bg-[#17243D] px-6 py-8 text-white shadow-[0_18px_50px_rgba(23,36,61,0.12)] sm:px-10 sm:py-10">
      <div className="relative z-10 flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
        <div>
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#DDBE70]">
            <span className="h-px w-7 bg-[#DDBE70]" />
            FurniRent / My Account
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Complete Your
            <span className="ml-2 font-serif italic text-[#DDBE70]">
              Booking.
            </span>
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
            A beautiful space begins with the right furniture. Choose your
            rental dates and confirm your booking.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDBE70] text-[#17243D]">
            <FiPackage size={21} />
          </div>

          <div>
            <p className="text-xs text-white/55">Items in your booking</p>
            <p className="mt-1 text-xl font-bold">{itemCount} Furniture</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-9 flex max-w-md items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DDBE70] text-xs font-bold text-[#17243D]">
            1
          </span>
          <span className="text-xs font-semibold text-white">
            Booking Details
          </span>
        </div>

        <div className="h-px flex-1 bg-white/20" />

        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-xs text-white/70">
            2
          </span>
          <span className="text-xs text-white/55">Confirmation</span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutHeader;
