import { useCartStore } from '../store/cartStore';

export function CartSummary() {
  const cartItems = useCartStore((state) => state.cartItems);
  const products = useCartStore((state) => state.products);
  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalSum = cartItems.reduce((sum, item) => {
    const product = products.find((prod) => prod.id === item.productId);

    if (!product) {
      return sum;
    }

    const productSum = product.price * item.quantity;

    return sum + productSum;
  }, 0);

  return (
    <div className="cart-container">
      <span>{cartItemsCount} items</span>
      <span>${totalSum.toFixed(2)}</span>
    </div>
  );
}
