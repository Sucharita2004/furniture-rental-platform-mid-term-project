import { FiSearch, FiX } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { setSearchTerm } from "../../store/slice/user/product.slice";

const FurnitureSearch = () => {
  const dispatch = useAppDispatch();

  const searchTerm = useAppSelector((state) => state.product.searchTerm);

  const handleSearch = (value: string) => {
    dispatch(setSearchTerm(value));
  };

  const clearSearch = () => {
    dispatch(setSearchTerm(""));
  };

  return (
    <div className="mb-8 rounded-2xl border border-[#EEE8DC] bg-white p-3 shadow-sm sm:p-4">
      <div className="relative flex items-center">
        <FiSearch size={20} className="absolute left-4 text-gray-400" />

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search furniture by name or description..."
          className="h-12 w-full rounded-xl border border-[#DDBE70] bg-white pl-12 pr-12 text-sm text-[#17243D] outline-none transition-all placeholder:text-gray-400 focus:border-[#B18C43] focus:ring-2 focus:ring-[#DDBE70]/20 sm:h-14 sm:text-base"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="absolute right-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-[#F5F0E5] hover:text-[#17243D]"
          >
            <FiX size={19} />
          </button>
        )}
      </div>
    </div>
  );
};

export default FurnitureSearch;
