import { useCartStore } from '../store/cartStore';

export function CartPage() {
  const cartItems = useCartStore((state) => state.cartItems);
  const products = useCartStore((state) => state.products);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeProduct = useCartStore((state) => state.removeProduct);

  if (cartItems.length === 0) {
    return <p>Your cart is empty</p>;
  }

  return (
    <div className="cart-page__container">
      {cartItems.map((item) => {
        const product = products.find((prod) => prod.id === item.productId);

        if (!product) return null;

        return (
          <article key={item.productId} aria-label={product.name} className="cart-item__card">
            <img src={`${import.meta.env.BASE_URL}${product.image.slice(1)}`} alt={product.name} />
            <div className="product__info">
              <h2>{product.name}</h2>
              <p>${product.price}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
            <div className="cart-btns_container">
              <button
                onClick={() => decreaseQuantity(item.productId)}
                disabled={item.quantity === 1}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <button
                onClick={() => increaseQuantity(item.productId)}
                aria-label="Increase quantity"
              >
                +
              </button>
              <button onClick={() => removeProduct(item.productId)} aria-label="Remove Item">
                Remove
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
