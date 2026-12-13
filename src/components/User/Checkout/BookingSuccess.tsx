
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiShoppingBag,
  FiArrowRight,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

const BookingSuccess = () => {
  const orderId = useAppSelector(
    (state) => state.checkout.orderId
  );

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#EAE3D7] bg-white shadow-[0_15px_50px_rgba(23,36,61,0.06)]">
      <div className="bg-[#17243D] px-6 py-14 text-center text-white sm:px-10">
        <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#DDBE70]/40 bg-[#DDBE70]/15 text-[#DDBE70]">
          <FiCheckCircle size={42} />
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#DDBE70]">
          Booking Confirmed
        </p>

        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Your Space,
          <span className="ml-2 font-serif italic text-[#DDBE70]">
            Your Style.
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/65">
          Your furniture booking has been successfully saved. Thank you for
          choosing FurniRent.
        </p>
      </div>

      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <div className="mx-auto max-w-lg rounded-2xl border border-[#EAE3D7] bg-[#FAF8F3] p-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
            Booking Reference
          </p>

          <p className="mt-3 break-all text-lg font-bold tracking-wide text-[#17243D]">
            {orderId || "Booking Confirmed"}
          </p>

          <div className="mx-auto mt-5 h-px w-16 bg-[#DDBE70]" />

          <p className="mt-4 text-sm text-slate-500">
            Booking completed successfully.
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/orders"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#17243D] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#293C5B]"
          >
            <FiShoppingBag />
            View My Orders
            <FiArrowRight />
          </Link>

          <Link
            to="/furniture"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EAE3D7] px-7 py-3.5 text-sm font-semibold text-[#17243D] transition hover:bg-[#F8F5EF]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
