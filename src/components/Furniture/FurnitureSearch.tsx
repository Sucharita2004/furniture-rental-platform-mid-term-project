import { FiSearch } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { setSearchTerm } from "../../store/slice/admin/adminUser.slice";


const FurnitureSearch = () => {
  const dispatch = useAppDispatch();

  const searchTerm = useAppSelector((state) => state.product.searchTerm);

  return (
    <div className="bg-white rounded-2xl border border-[#EEE8DC] shadow-sm p-5 mb-8">
      <div className="relative w-full">
        <FiSearch
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={searchTerm}
          onChange={(event) => dispatch(setSearchTerm(event.target.value))}
          placeholder="Search furniture by name or description..."
          className="w-full pl-12 pr-5 py-3.5 rounded-xl border border-gray-200 outline-none text-[#17243D] placeholder:text-gray-400 focus:border-[#B08D3B] focus:ring-2 focus:ring-[#DDBE70]/20 transition"
        />
      </div>
    </div>
  );
};

export default FurnitureSearch;
