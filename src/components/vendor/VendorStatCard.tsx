
import {
  FiDollarSign,
  FiCalendar,
  FiBox,
  FiClock,
  FiArrowUpRight,
} from "react-icons/fi";

import type { VendorStat } from "../../types/interface/vendor/vendor.interface";

const iconMap = {
  revenue: FiDollarSign,
  bookings: FiCalendar,
  furniture: FiBox,
  pending: FiClock,
};

interface VendorStatCardProps {
  item: VendorStat;
  index: number;
}

const VendorStatCard = ({ item, index }: VendorStatCardProps) => {
  const Icon = iconMap[item.icon as keyof typeof iconMap] || FiBox;

  return (
    <div className="group relative w-full min-w-0 overflow-hidden rounded-2xl border border-[#ECEBE5] bg-white p-4 shadow-[0_5px_25px_rgba(23,36,61,0.025)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(23,36,61,0.08)] sm:rounded-[22px] sm:p-6">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border-[18px] border-[#F7F5EF] transition duration-500 group-hover:scale-125" />

      <div className="relative flex items-center justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl"
          style={{ backgroundColor: item.bg, color: item.color }}
        >
          <Icon size={21} />
        </div>

        <span className="text-[10px] font-bold tracking-widest text-[#D5D8DE]">
          0{index + 1}
        </span>
      </div>

      <div className="relative mt-5 sm:mt-6">
        <p className="text-xs font-semibold text-[#929AAA]">
          {item.title}
        </p>

        <h3 className="mt-2 break-words text-2xl font-extrabold tracking-tight text-[#17243D] sm:text-[27px]">
          {item.value}
        </h3>
      </div>

      <div className="relative mt-4 flex flex-wrap items-center gap-2">
        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#EDF7F1] px-2 py-1 text-[10px] font-bold text-[#26966D]">
          <FiArrowUpRight size={12} />
          {item.change}
        </span>

        <span className="text-[10px] text-[#A0A8B5]">
          {item.description}
        </span>
      </div>
    </div>
  );
};

export default VendorStatCard;
