import { useCartStore } from '../store/cartStore';

export function ProductsPage() {
  const addProduct = useCartStore((state) => state.addProduct);
  const products = useCartStore((state) => state.products);
  const cartItems = useCartStore((state) => state.cartItems);

  return (
    <div className="products__grid">
      {products.map((product) => {
        const isInCart = cartItems.some((item) => item.productId === product.id);
        return (
          <article key={product.id} className="product__card">
            {isInCart && (
              <span className="product__cart-indicator" aria-label="In cart">
                ✓
              </span>
            )}
            <img src={`${import.meta.env.BASE_URL}${product.image.slice(1)}`} alt={product.name} />
            <div className="product__info">
              <h2>{product.name}</h2>
              <p>${product.price}</p>
            </div>
            <button className="add-btn" onClick={() => addProduct(product.id)}>
              Add to cart
            </button>
          </article>
        );
      })}
    </div>
  );
}
