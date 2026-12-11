import type { FormEventHandler } from "react";
import { MAX_PRODUCT_PRICE } from "../constants/product";
import type { ProductFormField, ProductFormState, ProductFieldErrors } from "../types/catalog";
import type { Product } from "../types/product";

interface ProductFormProps {
  isOpen: boolean;
  editingProduct: Product | null;
  formData: ProductFormState;
  fieldErrors: ProductFieldErrors;
  isSaving: boolean;
  onClose: () => void;
  onFieldChange: (field: ProductFormField, value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export default function ProductForm({
  isOpen,
  editingProduct,
  formData,
  fieldErrors,
  isSaving,
  onClose,
  onFieldChange,
  onSubmit,
}: ProductFormProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <section
      aria-labelledby="product-form-heading"
      className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2
            className="text-lg font-semibold text-slate-900"
            id="product-form-heading"
          >
            {editingProduct ? "Edit product" : "Add a product"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Enter the product name, price, and category.
          </p>
        </div>
        <button
          className="rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
          onClick={onClose}
          type="button"
        >
          Close
        </button>
      </div>

      <form className="grid gap-4 sm:grid-cols-3" onSubmit={onSubmit}>
        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor="product-name"
          >
            Product name <span aria-hidden="true" className="text-rose-700">*</span>
          </label>
          <input
            aria-describedby={fieldErrors.name ? "product-name-error" : undefined}
            aria-invalid={Boolean(fieldErrors.name)}
            autoComplete="off"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            id="product-name"
            maxLength={255}
            onChange={(event) => onFieldChange("name", event.target.value)}
            required
            type="text"
            value={formData.name}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-sm text-rose-700" id="product-name-error">
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor="product-price"
          >
            Price <span aria-hidden="true" className="text-rose-700">*</span>
          </label>
          <input
            aria-describedby={fieldErrors.price ? "product-price-error" : undefined}
            aria-invalid={Boolean(fieldErrors.price)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            id="product-price"
            inputMode="decimal"
            max={MAX_PRODUCT_PRICE}
            min="0"
            onChange={(event) => onFieldChange("price", event.target.value)}
            required
            step="any"
            type="number"
            value={formData.price}
          />
          {fieldErrors.price && (
            <p className="mt-1 text-sm text-rose-700" id="product-price-error">
              {fieldErrors.price}
            </p>
          )}
        </div>
        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor="product-category"
          >
            Category <span aria-hidden="true" className="text-rose-700">*</span>
          </label>
          <input
            aria-describedby={
              fieldErrors.category ? "product-category-error" : undefined
            }
            aria-invalid={Boolean(fieldErrors.category)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            id="product-category"
            maxLength={255}
            onChange={(event) => onFieldChange("category", event.target.value)}
            required
            type="text"
            value={formData.category}
          />
          {fieldErrors.category && (
            <p className="mt-1 text-sm text-rose-700" id="product-category-error">
              {fieldErrors.category}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 sm:col-span-3">
          <button
            className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800
              disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isSaving ? "Saving..." : editingProduct ? "Save changes" : "Save product"}
          </button>
          <button
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700
              hover:bg-slate-50"
            disabled={isSaving}
            onClick={onClose}
            type="button"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
