
import { FiPlus, FiSearch, FiSliders } from "react-icons/fi";
import VendorPageHeader from "../../components/vendor/VendorPageHeader";
import { vendorFurniture } from "../../services/json/vendor/vendorFurniture.json";
import VendorFurnitureCard from "../../components/vendor/VendorFurnitureCard";


const VendorFurniture = () => {
  return (
    <div>
      <VendorPageHeader
        eyebrow="YOUR COLLECTION"
        title="Furniture inventory"
        description="Showcase your collection and keep your rental catalogue organised."
        actionLabel="Add New Furniture"
      />

      <div className="mb-7 flex flex-col justify-between gap-3 rounded-2xl border border-[#ECEBE5] bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {["All Items", "Available", "Rented", "Maintenance"].map((item, index) => (
            <button
              type="button"
              key={item}
              className={`rounded-lg px-4 py-2.5 text-[10px] font-bold transition ${
                index === 0
                  ? "bg-[#17243D] text-white"
                  : "text-[#7E899B] hover:bg-[#F6F3EA] hover:text-[#17243D]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="flex h-10 min-w-0 items-center gap-2 rounded-lg border border-[#ECEBE5] px-3">
            <FiSearch size={15} className="text-[#929AAA]" />
            <input
              readOnly
              placeholder="Search furniture"
              className="w-full bg-transparent text-xs outline-none placeholder:text-[#A0A8B5]"
            />
          </div>
          <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-lg border border-[#ECEBE5] px-3 text-xs font-semibold text-[#526078] hover:bg-[#FFF9EA]"
          >
            <FiSliders size={15} /> Filter
          </button>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <p className="text-xs font-semibold text-[#929AAA]">
          Showing <span className="font-extrabold text-[#17243D]">04</span> furniture items
        </p>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-[#17243D] px-4 py-2.5 text-[10px] font-bold text-white hover:bg-[#263B55]"
        >
          <FiPlus size={14} /> Add Furniture
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {vendorFurniture.map((item) => (
          <VendorFurnitureCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default VendorFurniture;
