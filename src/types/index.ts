export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
export interface ProductCardProps {
  product: Product;
}
export type RootStackParamList = {
  Home: undefined;
  ProductDetails: { product: any };
};
export interface ProductState {
  products: Product[];
  favorites: number[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCategory: string | null;
}

export interface RootState {
  products: ProductState;
}