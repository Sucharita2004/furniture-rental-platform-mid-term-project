
import {
  FiDownload,
  FiArrowDownLeft,
  FiDollarSign,
  FiTrendingUp,
  FiCalendar,
  FiArrowUpRight,
} from "react-icons/fi";

import VendorPageHeader from "../../components/vendor/Furniture/VendorPageHeader";
import VendorEarningChart from "../../components/vendor/VendorEarningChart";
import VendorStatusBadge from "../../components/vendor/VendorStatusBadge";

import { vendorEarnings } from "../../services/json/vendor/vendorEarnings.json";

const VendorEarnings = () => {
  const summary = [
    {
      title: "Total Earnings",
      value: "₹84,500",
      icon: FiDollarSign,
      color: "#B58B39",
      bg: "#FFF5DF",
      note: "Lifetime rental income",
    },
    {
      title: "This Month",
      value: "₹18,250",
      icon: FiTrendingUp,
      color: "#36A789",
      bg: "#E9F8F2",
      note: "Monthly performance",
    },
    {
      title: "Pending Payout",
      value: "₹6,000",
      icon: FiArrowDownLeft,
      color: "#6484D6",
      bg: "#EDF2FF",
      note: "Awaiting settlement",
    },
  ];

  return (
    <div className="space-y-7">
      <VendorPageHeader
        eyebrow="FINANCIAL OVERVIEW"
        title="Your earnings"
        description="Track your rental income, payment records and business performance."
        actionLabel="Download Report"
      />

      {/* Earning Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {summary.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-[22px] border border-[#ECEBE5] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#F8F5EC] transition duration-500 group-hover:scale-150" />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#929AAA]">
                    {item.title}
                  </p>

                  <h3 className="mt-4 text-2xl font-extrabold text-[#17243D]">
                    {item.value}
                  </h3>
                </div>

                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:rotate-6"
                  style={{
                    color: item.color,
                    backgroundColor: item.bg,
                  }}
                >
                  <Icon size={22} />
                </div>
              </div>

              <div className="relative z-10 mt-5 flex items-center justify-between">
                <p className="text-[10px] text-[#929AAA]">{item.note}</p>

                <span className="text-[10px] font-bold text-[#B58B39]">
                  0{index + 1}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <VendorEarningChart />

      {/* Transaction History */}
      <div className="overflow-hidden rounded-[24px] border border-[#ECEBE5] bg-white shadow-[0_5px_25px_rgba(23,36,61,0.025)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EFEA] px-5 py-5 sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF5DF] text-[#B58B39]">
                <FiCalendar size={19} />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-[#17243D]">
                  Transaction History
                </h3>

                <p className="mt-1 text-[10px] text-[#929AAA]">
                  Your recent rental payments
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-[#ECEBE5] px-4 py-2.5 text-[10px] font-bold text-[#526078] transition hover:border-[#DDBE70] hover:bg-[#FFF9EA] hover:text-[#17243D]"
          >
            <FiDownload size={14} />
            Export Report
          </button>
        </div>

        {/* Transaction Header */}
        <div className="hidden grid-cols-[1fr_1.5fr_1fr_1fr_1fr] gap-4 bg-[#FAFAF7] px-6 py-4 lg:grid">
          {["DATE", "DESCRIPTION", "BOOKING ID", "AMOUNT", "STATUS"].map(
            (heading) => (
              <p
                key={heading}
                className="text-[9px] font-extrabold tracking-[1.2px] text-[#929AAA]"
              >
                {heading}
              </p>
            )
          )}
        </div>

        {/* Transaction Items */}
        <div className="divide-y divide-[#F0EFEA]">
          {vendorEarnings.map((item) => (
            <div
              key={item.id}
              className="grid gap-4 px-5 py-5 transition hover:bg-[#FCFBF7] sm:px-6 lg:grid-cols-[1fr_1.5fr_1fr_1fr_1fr] lg:items-center"
            >
              {/* Date */}
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-wider text-[#A0A7B2] lg:hidden">
                  DATE
                </p>

                <p className="text-xs font-semibold text-[#68748A]">
                  {item.date}
                </p>
              </div>

              {/* Description */}
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-wider text-[#A0A7B2] lg:hidden">
                  DESCRIPTION
                </p>

                <p className="text-xs font-bold text-[#27354C]">
                  {item.description}
                </p>
              </div>

              {/* Booking ID */}
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-wider text-[#A0A7B2] lg:hidden">
                  BOOKING ID
                </p>

                <span className="inline-flex rounded-lg bg-[#FFF8E9] px-2.5 py-1.5 text-[10px] font-extrabold text-[#B58B39]">
                  {item.bookingId}
                </span>
              </div>

              {/* Amount */}
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-wider text-[#A0A7B2] lg:hidden">
                  AMOUNT
                </p>

                <p className="text-sm font-extrabold text-[#17243D]">
                  ₹{item.amount.toLocaleString("en-IN")}
                </p>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between lg:justify-start">
                <div>
                  <p className="mb-2 text-[9px] font-bold tracking-wider text-[#A0A7B2] lg:hidden">
                    STATUS
                  </p>

                  <VendorStatusBadge status={item.status} />
                </div>

                <FiArrowUpRight
                  size={16}
                  className="text-[#B8BEC8] lg:hidden"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F0EFEA] bg-[#FAFAF7] px-5 py-4 sm:px-6">
          <p className="text-[10px] text-[#929AAA]">
            Showing{" "}
            <span className="font-bold text-[#17243D]">
              {vendorEarnings.length}
            </span>{" "}
            recent transactions
          </p>

          <span className="text-[10px] font-bold text-[#B58B39]">
            FurniRent Financial Records
          </span>
        </div>
      </div>
    </div>
  );
};

export default VendorEarnings;
