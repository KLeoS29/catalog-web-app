import type { Product } from "../types/product";

interface ProductTableProps {
  products: Product[];
  isSaving: boolean;
  deletingId: string | null;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductTable({
  products,
  isSaving,
  deletingId,
  onEdit,
  onDelete,
}: ProductTableProps) {
  return (
    <table className="w-full min-w-[36rem] border-collapse text-left">
      <thead>
        <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <th className="px-6 py-3.5" scope="col">Product name</th>
          <th className="px-6 py-3.5" scope="col">Category</th>
          <th className="px-6 py-3.5 text-right" scope="col">Price</th>
          <th className="px-6 py-3.5 text-right" scope="col">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {products.map((product) => (
          <tr className="text-sm text-slate-700" key={product.id}>
            <th className="px-6 py-4 font-medium text-slate-900" scope="row">
              {product.name}
            </th>
            <td className="px-6 py-4">{product.category}</td>
            <td className="px-6 py-4 text-right tabular-nums">
              {product.price.toFixed(2)}
            </td>
            <td className="px-6 py-4 text-right">
              <div className="flex justify-end gap-3">
                <button
                  className="font-semibold text-teal-800 hover:text-teal-950"
                  disabled={isSaving || deletingId !== null}
                  onClick={() => onEdit(product)}
                  type="button"
                >
                  Edit
                </button>
                <button
                  className="font-semibold text-rose-700 hover:text-rose-900 disabled:opacity-50"
                  disabled={isSaving || deletingId !== null}
                  onClick={() => void onDelete(product)}
                  type="button"
                >
                  {deletingId === product.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
