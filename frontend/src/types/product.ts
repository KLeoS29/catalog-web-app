export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

export interface ProductInput {
  name: string;
  price: number;
  category: string;
}
