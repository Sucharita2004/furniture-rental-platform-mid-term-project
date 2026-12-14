
import { FiTrendingUp } from "react-icons/fi";

const earningData = [
  { month: "Jun", value: 42 },
  { month: "Jul", value: 65 },
  { month: "Aug", value: 52 },
  { month: "Sep", value: 78 },
  { month: "Oct", value: 60 },
  { month: "Nov", value: 92 },
];

const VendorEarningChart = () => {
  return (
    <div className="w-full min-w-0 rounded-2xl border border-[#ECEBE5] bg-white p-4 shadow-[0_5px_25px_rgba(23,36,61,0.025)] sm:rounded-[22px] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[1.5px] text-[#929AAA]">
            REVENUE OVERVIEW
          </p>

          <h3 className="mt-2 text-2xl font-extrabold text-[#17243D] sm:text-3xl">
            ₹84,500
          </h3>

          <p className="mt-1 text-[10px] text-[#929AAA]">
            Last 6 months
          </p>
        </div>

        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#EDF7F1] px-2.5 py-2 text-[10px] font-bold text-[#26966D]">
          <FiTrendingUp size={13} /> 12.5%
        </span>
      </div>

      <div className="mt-7 flex h-[150px] items-end justify-between gap-2 border-b border-[#EDEDE8] px-1 sm:mt-8 sm:h-[180px] sm:gap-3">
        {earningData.map((item, index) => (
          <div
            key={item.month}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
          >
            <div className="flex h-full w-full items-end justify-center">
              <div
                className={`w-full max-w-[34px] rounded-t-lg transition-all duration-500 ${
                  index === earningData.length - 1
                    ? "bg-[#DDBE70] shadow-lg shadow-[#DDBE70]/20"
                    : "bg-[#E9EDF1] hover:bg-[#DDBE70]/60"
                }`}
                style={{ height: `${item.value}%` }}
              />
            </div>

            <span className="pb-2 text-[9px] font-semibold text-[#929AAA] sm:text-[10px]">
              {item.month}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#929AAA]">
        <span>Monthly performance</span>
        <span className="font-semibold text-[#B58B39]">
          November 2026
        </span>
      </div>
    </div>
  );
};

export default VendorEarningChart;
