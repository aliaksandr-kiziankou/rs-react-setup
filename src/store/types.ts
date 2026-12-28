export type CartItem = {
  productId: number;
  quantity: number;
};

export interface CartState {
  products: Product[];
  cartItems: CartItem[];
  addProduct: (productId: number) => void;
  removeProduct: (productId: number) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}
