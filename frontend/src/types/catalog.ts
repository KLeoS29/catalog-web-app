export interface ProductFormState {
  name: string;
  price: string;
  category: string;
}

export type ProductFormField = keyof ProductFormState;
export type ProductFieldErrors = Record<string, string>;
