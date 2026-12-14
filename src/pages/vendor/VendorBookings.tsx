import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

import VendorPageHeader from "../../components/vendor/Furniture/VendorPageHeader";
import VendorBookingTable from "../../components/vendor/VendorBookingTable";

import { vendorBookings } from "../../services/json/vendor/vendorBookings.json";

const VendorBookings = () => {
  const summary = [
    {
      label: "Total Bookings",
      value: "126",
      icon: FiCalendar,
      color: "#6484D6",
      bg: "#EDF2FF",
    },
    {
      label: "Active",
      value: "48",
      icon: FiCheckCircle,
      color: "#36A789",
      bg: "#E9F8F2",
    },
    {
      label: "Pending",
      value: "12",
      icon: FiClock,
      color: "#D99A42",
      bg: "#FFF4E5",
    },
    {
      label: "Cancelled",
      value: "08",
      icon: FiXCircle,
      color: "#D96C6C",
      bg: "#FFF0F0",
    },
  ];

  const filters = [
    "All Bookings",
    "Active",
    "Confirmed",
    "Pending",
    "Completed",
    "Cancelled",
  ];

  return (
    <div className="w-full min-w-0 space-y-6 pb-6">
      <VendorPageHeader
        eyebrow="RENTAL MANAGEMENT"
        title="Booking centre"
        description="All your customer reservations, rental periods and booking updates in one place."
      />

      {/* Booking Summary */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="min-w-0 rounded-2xl border border-[#ECEBE5] bg-white p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#929AAA]">
                  {item.label}
                </p>

                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    color: item.color,
                    backgroundColor: item.bg,
                  }}
                >
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold text-[#17243D]">
                {item.value}
              </h3>
            </div>
          );
        })}
      </div>

      {/* Booking Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((item, index) => (
          <button
            type="button"
            key={item}
            className={`rounded-lg px-3 py-2.5 text-[10px] font-bold transition sm:px-4 ${
              index === 0
                ? "bg-[#17243D] text-white"
                : "border border-[#ECEBE5] bg-white text-[#7E899B] hover:border-[#DDBE70] hover:text-[#17243D]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Booking Table */}
      <div className="w-full min-w-0">
        <VendorBookingTable bookings={vendorBookings} />
      </div>
    </div>
  );
};

export default VendorBookings;