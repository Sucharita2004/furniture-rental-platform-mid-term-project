import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { setSortBy } from "../../store/slice/user/product.slice";

const FurnitureListHeader = () => {
  const dispatch = useAppDispatch();

  const sortBy = useAppSelector((state) => state.product.sortBy);

  const productCount = useAppSelector((state) => state.product.products.length);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
      <div>
        <p className="text-[#B08D3B] text-sm font-semibold uppercase tracking-wider">
          Explore
        </p>

        <h2 className="text-3xl font-bold text-[#17243D] mt-1">
          Furniture Collection
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          {productCount} furniture items available
        </p>
      </div>

      <select
        value={sortBy}
        onChange={(event) => dispatch(setSortBy(event.target.value))}
        className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-600 outline-none focus:border-[#B08D3B]"
      >
        <option value="latest">Latest First</option>
        <option value="priceLow">Price: Low to High</option>
        <option value="priceHigh">Price: High to Low</option>
        <option value="name">Name: A to Z</option>
      </select>
    </div>
  );
};

export default FurnitureListHeader;
