
import { FiArrowUpRight } from "react-icons/fi";

interface VendorPageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
}

const VendorPageHeader = ({
  eyebrow,
  title,
  description,
  actionLabel,
}: VendorPageHeaderProps) => {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-[10px] font-extrabold tracking-[2.5px] text-[#B58B39]">
          {eyebrow}
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#17243D] sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-xs leading-6 text-[#929AAA] sm:text-sm">
          {description}
        </p>
      </div>

      {actionLabel && (
        <button
          type="button"
          className="flex w-fit items-center gap-2 rounded-xl bg-[#17243D] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#17243D]/10 transition hover:-translate-y-0.5 hover:bg-[#263B55]"
        >
          {actionLabel}
          <FiArrowUpRight size={15} />
        </button>
      )}
    </div>
  );
};

export default VendorPageHeader;
