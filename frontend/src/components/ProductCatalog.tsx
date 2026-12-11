import CategoryFilter from "./CategoryFilter";
import ProductTable from "./ProductTable";
import type { Product } from "../types/product";

interface ProductCatalogProps {
  productCount: number;
  categories: string[];
  selectedCategory: string;
  visibleProducts: Product[];
  isLoading: boolean;
  loadError: string;
  isSaving: boolean;
  deletingId: string | null;
  onCategoryChange: (category: string) => void;
  onRetry: () => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductCatalog({
  productCount,
  categories,
  selectedCategory,
  visibleProducts,
  isLoading,
  loadError,
  isSaving,
  deletingId,
  onCategoryChange,
  onRetry,
  onEdit,
  onDelete,
}: ProductCatalogProps) {
  return (
    <section
      aria-labelledby="products-heading"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div
        className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5
          sm:flex-row sm:items-end sm:justify-between sm:px-7"
      >
        <div>
          <h2 className="text-lg font-semibold text-slate-900" id="products-heading">
            Products
          </h2>
        </div>
        <CategoryFilter
          categories={categories}
          onCategoryChange={onCategoryChange}
          selectedCategory={selectedCategory}
        />
      </div>

      {isLoading && (
        <p className="px-6 py-10 text-center text-sm text-slate-600" role="status">
          Loading products...
        </p>
      )}

      {!isLoading && loadError && (
        <div className="px-6 py-10 text-center" role="alert">
          <p className="font-medium text-rose-800">{loadError}</p>
          <button
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            onClick={onRetry}
            type="button"
          >
            Try again
          </button>
        </div>
      )}

      {!isLoading && !loadError && productCount === 0 && (
        <div className="px-6 py-14 text-center" role="status">
          <p className="font-medium text-slate-800">No products yet</p>
        </div>
      )}

      {!isLoading && !loadError && productCount > 0 && (
        <div className="overflow-x-auto">
          {visibleProducts.length === 0 ? (
            <p className="px-6 py-12 text-center text-sm text-slate-600" role="status">
              No products in this category.
            </p>
          ) : (
            <ProductTable
              deletingId={deletingId}
              isSaving={isSaving}
              onDelete={onDelete}
              onEdit={onEdit}
              products={visibleProducts}
            />
          )}
        </div>
      )}
    </section>
  );
}
