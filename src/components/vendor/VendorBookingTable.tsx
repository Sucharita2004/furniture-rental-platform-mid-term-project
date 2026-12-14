
import { FiArrowUpRight, FiMoreHorizontal } from "react-icons/fi";

import VendorStatusBadge from "./VendorStatusBadge";
import type { VendorBooking } from "../../types/interface/vendor/vendor.interface";

interface VendorBookingTableProps {
  bookings: VendorBooking[];
}

const VendorBookingTable = ({ bookings }: VendorBookingTableProps) => {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#ECEBE5] bg-white shadow-[0_5px_25px_rgba(23,36,61,0.025)] sm:rounded-[22px]">
      <div className="flex flex-col gap-3 border-b border-[#F0EFEA] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div className="min-w-0">
          <h3 className="text-base font-extrabold text-[#17243D]">
            Recent Bookings
          </h3>
          <p className="mt-1 text-[11px] text-[#929AAA]">
            Keep track of your latest rental activity
          </p>
        </div>

        <button
          type="button"
          className="flex w-fit shrink-0 items-center gap-2 rounded-lg border border-[#EAE8E0] px-3 py-2 text-[10px] font-bold text-[#17243D] transition hover:border-[#DDBE70] hover:bg-[#FFF9EA]"
        >
          View all <FiArrowUpRight size={13} />
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="bg-[#FAFAF7] text-[9px] font-bold tracking-[1.3px] text-[#9BA2AF]">
              <th className="whitespace-nowrap px-4 py-4 sm:px-6">BOOKING ID</th>
              <th className="whitespace-nowrap px-4 py-4">CUSTOMER</th>
              <th className="whitespace-nowrap px-4 py-4">FURNITURE</th>
              <th className="whitespace-nowrap px-4 py-4">RENTAL PERIOD</th>
              <th className="whitespace-nowrap px-4 py-4">AMOUNT</th>
              <th className="whitespace-nowrap px-4 py-4">STATUS</th>
              <th className="px-4 py-4"> </th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-t border-[#F1F0EB] transition hover:bg-[#FCFBF7]"
              >
                <td className="whitespace-nowrap px-4 py-4 text-xs font-extrabold text-[#B58B39] sm:px-6">
                  {booking.id}
                </td>

                <td className="px-4 py-4">
                  <p className="whitespace-nowrap text-xs font-bold text-[#27354C]">
                    {booking.customer}
                  </p>
                  <p className="mt-1 whitespace-nowrap text-[10px] text-[#A0A7B2]">
                    {booking.date}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <p className="whitespace-nowrap text-xs font-semibold text-[#526078]">
                    {booking.furniture}
                  </p>
                  <p className="mt-1 whitespace-nowrap text-[10px] text-[#A0A7B2]">
                    {booking.category}
                  </p>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs text-[#68748A]">
                  {booking.period}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs font-extrabold text-[#17243D]">
                  ₹{booking.amount.toLocaleString("en-IN")}
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <VendorStatusBadge status={booking.status} />
                </td>

                <td className="px-4 py-4">
                  <button
                    type="button"
                    aria-label="More options"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#9BA2AF] transition hover:bg-[#F3F0E8] hover:text-[#17243D]"
                  >
                    <FiMoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VendorBookingTable;
