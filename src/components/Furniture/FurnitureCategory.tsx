import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { setSelectedCategory } from "../../store/slice/user/product.slice";

const FurnitureCategory = () => {
  const dispatch = useAppDispatch();

  const selectedCategory = useAppSelector(
    (state) => state.product.selectedCategory,
  );

  const categories = useAppSelector((state) => state.category.allCategories);

  const publishedCategories = categories.filter(
    (category) => category.isPublished,
  );

  const categoryItems = [
    { id: "All", name: "All" },
    ...publishedCategories.map((category) => ({
      id: category.$id,
      name: category.name,
    })),
  ];

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categoryItems.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => dispatch(setSelectedCategory(category.id))}
          className={
            selectedCategory === category.id
              ? "px-5 py-2.5 rounded-full bg-[#17243D] text-white text-sm font-semibold shadow-md"
              : "px-5 py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm hover:border-[#DDBE70] hover:text-[#17243D] transition"
          }
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default FurnitureCategory;
