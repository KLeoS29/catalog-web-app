interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex w-full items-center gap-3 sm:max-w-xs">
      <label
        className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-700"
        htmlFor="category-filter"
      >
        Filter by category
      </label>
      <select
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5
          text-sm text-slate-800 shadow-sm"
        id="category-filter"
        onChange={(event) => onCategoryChange(event.target.value)}
        value={selectedCategory}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
