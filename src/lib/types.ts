export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  tagline: string;
  benefits: string[];
  ingredients: string;
  ritual: string;
  image: string;
  isFeatured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
