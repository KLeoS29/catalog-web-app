import axios from "axios";
import type { Product, ProductInput } from "../types/product";

const api = axios.create({ baseURL: "/api" });

interface ApiErrorResponse {
  error?: {
    message?: string;
    details?: Record<string, string>;
  };
}

/** Fetches the full catalog for display and client-side category filtering. */
export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await api.get<Product[]>("/products", { signal });
  return response.data;
}

/** Creates a product through the REST API. */
export async function createProduct(product: ProductInput): Promise<Product> {
  const response = await api.post<Product>("/products", product);
  return response.data;
}

/** Replaces a product's editable fields through the REST API. */
export async function updateProduct(
  id: string,
  product: ProductInput,
): Promise<Product> {
  const response = await api.put<Product>(`/products/${id}`, product);
  return response.data;
}

/** Deletes a product through the REST API. */
export async function deleteProduct(id: string): Promise<void> {
  await api.delete(`/products/${id}`);
}

/** Returns a safe, user-facing message for a failed API request. */
export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.error?.message
      ?? "The request could not be completed. Check the backend connection and try again.";
  }

  return "The request could not be completed. Try again.";
}

/** Extracts backend field errors when the request was rejected as invalid. */
export function getApiFieldErrors(error: unknown): Record<string, string> {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const details = error.response?.data?.error?.details;
    if (details) {
      return details;
    }
  }

  return {};
}
