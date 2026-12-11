import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  getApiErrorMessage,
  getApiFieldErrors,
  updateProduct,
} from "../api/products";
import { MAX_PRODUCT_PRICE } from "../constants/product";
import type { Product, ProductInput } from "../types/product";
import type {
  ProductFieldErrors,
  ProductFormField,
  ProductFormState,
} from "../types/catalog";

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormState>({
    name: "",
    price: "",
    category: "",
  });
  const [fieldErrors, setFieldErrors] = useState<ProductFieldErrors>({});
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const requestController = useRef<AbortController | null>(null);

  const loadProducts = useCallback(async () => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    setIsLoading(true);
    setLoadError("");

    try {
      const loadedProducts = await fetchProducts(controller.signal);
      if (!controller.signal.aborted) {
        setProducts(loadedProducts);
      }
    } catch (error: unknown) {
      if (!controller.signal.aborted) {
        setLoadError(getApiErrorMessage(error));
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadProducts();
    return () => requestController.current?.abort();
  }, [loadProducts]);

  const categories = Array.from(
    new Set(products.map((product) => product.category)),
  ).sort((first, second) => first.localeCompare(second));
  const visibleProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  function openCreateForm() {
    setEditingProduct(null);
    setFormData({ name: "", price: "", category: "" });
    setFieldErrors({});
    setFormError("");
    setSuccessMessage("");
    setIsFormOpen(true);
  }

  function openEditForm(product: Product) {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toFixed(2),
      category: product.category,
    });
    setFieldErrors({});
    setFormError("");
    setSuccessMessage("");
    setIsFormOpen(true);
  }

  function updateFormField(field: ProductFormField, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError("");
    setSuccessMessage("");

    const price = Number(formData.price);
    const errors: ProductFieldErrors = {};
    if (!formData.name.trim()) {
      errors.name = "Name is required.";
    }
    if (!formData.category.trim()) {
      errors.category = "Category is required.";
    }
    if (!formData.price.trim() || !Number.isFinite(price)) {
      errors.price = "Enter a valid price.";
    } else if (price < 0) {
      errors.price = "Price cannot be negative.";
    } else if (price > MAX_PRODUCT_PRICE) {
      errors.price = "Price exceeds the supported maximum.";
    }

    const roundedPrice = Number.isFinite(price)
      ? Math.round((price + Number.EPSILON) * 100) / 100
      : Number.NaN;
    if (!errors.price && roundedPrice > MAX_PRODUCT_PRICE) {
      errors.price = "Price exceeds the supported maximum after rounding.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const input: ProductInput = {
      name: formData.name.trim(),
      price: roundedPrice,
      category: formData.category.trim(),
    };
    setIsSaving(true);

    try {
      const savedProduct = editingProduct
        ? await updateProduct(editingProduct.id, input)
        : await createProduct(input);
      setProducts((current) => {
        const alreadyExists = current.some((product) => product.id === savedProduct.id);
        const next = alreadyExists
          ? current.map((product) => (
            product.id === savedProduct.id ? savedProduct : product
          ))
          : [...current, savedProduct];
        return next.sort((first, second) => first.name.localeCompare(second.name));
      });
      setSelectedCategory("");
      setIsFormOpen(false);
      setEditingProduct(null);
      setSuccessMessage(
        editingProduct ? "Product updated successfully." : "Product added successfully.",
      );
    } catch (error: unknown) {
      setFieldErrors(getApiFieldErrors(error));
      setFormError(getApiErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    setFormError("");
    setSuccessMessage("");
    setDeletingId(product.id);

    try {
      await deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setSuccessMessage("Product deleted successfully.");
    } catch (error: unknown) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  }

  return {
    products,
    categories,
    visibleProducts,
    selectedCategory,
    setSelectedCategory,
    isLoading,
    loadError,
    loadProducts,
    isFormOpen,
    editingProduct,
    formData,
    fieldErrors,
    formError,
    successMessage,
    isSaving,
    deletingId,
    openCreateForm,
    openEditForm,
    updateFormField,
    handleSubmit,
    handleDelete,
    closeForm: () => setIsFormOpen(false),
  };
}
