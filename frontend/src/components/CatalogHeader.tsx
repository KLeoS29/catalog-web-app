interface CatalogHeaderProps {
  productCount: number;
  onAddProduct: () => void;
}

export default function CatalogHeader({
  productCount,
  onAddProduct,
}: CatalogHeaderProps) {
  return (
    <header
      className="mb-8 flex flex-col gap-5 border-b border-slate-200 pb-7
        sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Product Catalog Web App
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <p className="w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
          {productCount} {productCount === 1 ? "product" : "products"}
        </p>
        <button
          className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800"
          onClick={onAddProduct}
          type="button"
        >
          Add product
        </button>
      </div>
    </header>
  );
}
