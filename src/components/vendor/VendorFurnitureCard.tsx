
import { FiStar, FiCalendar, FiArrowUpRight } from "react-icons/fi";

import VendorStatusBadge from "./VendorStatusBadge";
import type { VendorFurnitureItem } from "../../types/interface/vendor/vendor.interface";

const VendorFurnitureCard = ({ item }: { item: VendorFurnitureItem }) => {
  return (
    <div className="group w-full min-w-0 overflow-hidden rounded-2xl border border-[#ECEBE5] bg-white shadow-[0_5px_25px_rgba(23,36,61,0.025)] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-[22px]">
      <div className="relative h-[170px] overflow-hidden bg-[#F0EEE8] sm:h-[190px]">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
          <VendorStatusBadge status={item.status} />
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-[10px] font-bold text-[#17243D] shadow">
          <FiStar size={12} className="fill-[#DDBE70] text-[#B58B39]" />
          {item.rating}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-[9px] font-extrabold uppercase tracking-[1.7px] text-[#B58B39]">
          {item.category}
        </p>

        <h3 className="mt-2 break-words text-sm font-extrabold text-[#17243D]">
          {item.name}
        </h3>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] text-[#929AAA]">Rental price</p>

            <p className="mt-1 break-words text-lg font-extrabold text-[#17243D] sm:text-xl">
              ₹{item.price.toLocaleString("en-IN")}
              <span className="ml-1 text-[10px] font-medium text-[#929AAA]">
                / month
              </span>
            </p>
          </div>

          <div className="shrink-0 text-right">
            <div className="flex items-center justify-end gap-1 text-[#929AAA]">
              <FiCalendar size={12} />
              <span className="text-[10px]">Bookings</span>
            </div>

            <p className="mt-1 text-sm font-extrabold text-[#17243D]">
              {item.bookings}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#EAE8E0] py-3 text-[11px] font-bold text-[#17243D] transition hover:border-[#DDBE70] hover:bg-[#FFF9EA]"
        >
          View Details <FiArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default VendorFurnitureCard;
