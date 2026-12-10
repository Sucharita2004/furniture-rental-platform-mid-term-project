import { FiArrowUpRight, FiPackage, FiCalendar, FiStar } from "react-icons/fi";
import VendorPageHeader from "../../components/vendor/Furniture/VendorPageHeader";
import { vendorStats } from "../../services/json/vendor/vendorStats.json";
import VendorStatCard from "../../components/vendor/VendorStatCard";
import VendorEarningChart from "../../components/vendor/VendorEarningChart";
import VendorBookingTable from "../../components/vendor/VendorBookingTable";
import { vendorBookings } from "../../services/json/vendor/vendorBookings.json";


const VendorDashboard = () => {
  return (
    <div>
      <VendorPageHeader
        eyebrow="MONDAY, 20 NOVEMBER 2026"
        title="Your business at a glance."
        description="A little overview of how your furniture rental business is performing."
      />

     <div className="relative mt-6 mb-8 overflow-hidden rounded-[26px] bg-[#17243D] p-6 text-white shadow-xl shadow-[#17243D]/10 sm:p-8">
        <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
        <div className="absolute -bottom-28 right-40 h-60 w-60 rounded-full bg-[#DDBE70]/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-7 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-[#DDBE70]/30 bg-[#DDBE70]/10 px-3 py-2 text-[10px] font-bold text-[#E7CA83]">
              <FiStar size={12} />
              YOUR VENDOR JOURNEY
            </div>
            <h2 className="max-w-lg text-2xl font-extrabold leading-tight sm:text-3xl">
              Great spaces begin with
              <span className="text-[#DDBE70]"> beautiful furniture.</span>
            </h2>
            <p className="mt-3 max-w-lg text-xs leading-6 text-white/55 sm:text-sm">
              Your store is growing. Keep your collection fresh, manage your
              bookings and give customers a reason to come back.
            </p>
            <button
              type="button"
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#DDBE70] px-5 py-3 text-xs font-extrabold text-[#17243D] transition hover:bg-[#EBD28F]"
            >
              Explore your workspace <FiArrowUpRight size={15} />
            </button>
          </div>

          <div className="relative hidden justify-center md:flex">
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-[#DDBE70]/30 bg-[#DDBE70]/10">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#DDBE70]/40 bg-[#DDBE70]/15 text-[#DDBE70]">
                <FiPackage size={48} strokeWidth={1.2} />
              </div>
            </div>
            <div className="absolute bottom-1 right-0 rounded-xl border border-white/10 bg-[#263B55] px-4 py-3 shadow-xl">
              <p className="text-[9px] text-white/50">Store performance</p>
              <p className="mt-1 text-lg font-extrabold text-[#DDBE70]">Excellent</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {vendorStats.map((item, index) => (
          <VendorStatCard key={item.id} item={item} index={index} />
        ))}
      </div>

      <div className="mb-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <VendorEarningChart />

        <div className="rounded-[22px] border border-[#ECEBE5] bg-white p-5 shadow-[0_5px_25px_rgba(23,36,61,0.025)] sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-[#17243D]">
                Booking Snapshot
              </h3>
              <p className="mt-1 text-[10px] text-[#929AAA]">
                Your rental activity
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF5DF] text-[#B58B39]">
              <FiCalendar size={19} />
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {[
              { label: "Active bookings", count: 48, percent: 78, color: "#36A789" },
              { label: "Confirmed bookings", count: 32, percent: 58, color: "#6484D6" },
              { label: "Pending requests", count: 12, percent: 28, color: "#D99A42" },
              { label: "Completed bookings", count: 34, percent: 68, color: "#B58B39" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#647087]">
                    {item.label}
                  </span>
                  <span className="text-xs font-extrabold text-[#17243D]">
                    {item.count}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#F0F0EC]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.percent}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <VendorBookingTable bookings={vendorBookings.slice(0, 4)} />
    </div>
  );
};

export default VendorDashboard;
