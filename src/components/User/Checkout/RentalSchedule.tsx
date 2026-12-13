
import {
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setRentalDate } from "../../../store/slice/user/checkout.slice";
import {
  storage,
  categoryBucketId,
} from "../../../lib/AppwriteClient";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getToday = () => formatLocalDate(new Date());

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

const RentalSchedule = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.$id ?? "";

  const items = useAppSelector(
    (state) => state.cart.cartByUser[userId] ?? []
  );

  const rentalDates = useAppSelector(
    (state) => state.checkout.rentalDates
  );

  const getItemDates = (furnitureId: string) => {
    return (
      rentalDates[furnitureId] ?? {
        startDate: getToday(),
        endDate: getToday(),
      }
    );
  };

  const updateRentalDate = (
    furnitureId: string,
    field: "startDate" | "endDate",
    value: string
  ) => {
    dispatch(
      setRentalDate({
        furnitureId,
        field,
        value,
      })
    );
  };

  return (
    <section className="rounded-[24px] border border-[#EAE3D7] bg-white p-5 shadow-[0_8px_35px_rgba(23,36,61,0.035)] sm:p-7">
      <div className="mb-7 flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF0EC] text-[#527A61]">
          <FiCalendar size={21} />
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#527A61]">
            Step 02
          </p>

          <h2 className="mt-1 text-lg font-bold text-[#17243D] sm:text-xl">
            Your Rental Schedule
          </h2>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            Select individual rental dates for each furniture.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => {
          const dates = getItemDates(item.furnitureId);

          const totalDays = calculateDays(
            dates.startDate,
            dates.endDate
          );

          const subtotal =
            item.pricePerDay * item.quantity * totalDays;

          const minEndDate = dates.startDate || getToday();

          return (
            <div
              key={item.furnitureId}
              className="overflow-hidden rounded-2xl border border-[#EAE3D7] bg-[#FCFBF8]"
            >
              <div className="flex items-center gap-3 border-b border-[#EAE3D7] p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#17243D] text-xs font-bold text-[#DDBE70]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <img
                    src={getFurnitureImageUrl(item.image)}
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.src = "/furnirent-logo.png";
                    }}
                    className="h-12 w-12 rounded-xl border border-[#EAE3D7] bg-white object-contain p-1"
                  />

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#17243D]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {formatCurrency(item.pricePerDay)} / day
                      <span className="mx-1.5">·</span>
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>

                <span className="hidden rounded-lg bg-[#F1EBDD] px-3 py-2 text-xs font-bold text-[#A17C37] sm:inline-block">
                  {totalDays > 0
                    ? `${totalDays} Days`
                    : "Select Dates"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`start-${item.furnitureId}`}
                    className="mb-2 flex items-center gap-2 text-xs font-bold text-[#17243D]"
                  >
                    <FiCalendar className="text-[#A17C37]" />
                    Rental Start Date
                  </label>

                  <input
                    id={`start-${item.furnitureId}`}
                    type="date"
                    min={getToday()}
                    required
                    value={dates.startDate}
                    onChange={(event) =>
                      updateRentalDate(
                        item.furnitureId,
                        "startDate",
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-[#EAE3D7] bg-white px-3 py-3 text-sm text-[#17243D] outline-none transition focus:border-[#B18C43] focus:ring-4 focus:ring-[#DDBE70]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`end-${item.furnitureId}`}
                    className="mb-2 flex items-center gap-2 text-xs font-bold text-[#17243D]"
                  >
                    <FiCalendar className="text-[#A17C37]" />
                    Rental End Date
                  </label>

                  <input
                    id={`end-${item.furnitureId}`}
                    type="date"
                    min={minEndDate}
                    required
                    value={dates.endDate}
                    onChange={(event) =>
                      updateRentalDate(
                        item.furnitureId,
                        "endDate",
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-[#EAE3D7] bg-white px-3 py-3 text-sm text-[#17243D] outline-none transition focus:border-[#B18C43] focus:ring-4 focus:ring-[#DDBE70]/10"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE3D7] bg-white px-4 py-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <FiClock className="text-[#A17C37]" />
                  Rental duration
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-500">
                    Item total
                  </span>

                  <p className="text-sm font-bold text-[#17243D]">
                    {totalDays > 0
                      ? formatCurrency(subtotal)
                      : "Invalid dates"}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#EAE3D7] bg-[#FAF8F3] p-4">
        <FiClock className="mt-0.5 shrink-0 text-[#A17C37]" size={17} />

        <p className="text-xs leading-5 text-slate-500">
          Rental duration is calculated using inclusive dates. Each furniture
          can have its own rental schedule.
        </p>
      </div>
    </section>
  );
};

export default RentalSchedule;
