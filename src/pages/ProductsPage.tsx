import { useCartStore } from '../store/cartStore';

export function ProductsPage() {
  const addProduct = useCartStore((state) => state.addProduct);
  const products = useCartStore((state) => state.products);

  return (
    <div className="products__grid">
      {products.map((product) => (
        <article key={product.id} className="product__card">
          <img src={`${import.meta.env.BASE_URL}${product.image.slice(1)}`} alt={product.name} />
          <div className="product__info">
            <h2>{product.name}</h2>
            <p>${product.price}</p>
          </div>
          <button className="add-btn" onClick={() => addProduct(product.id)}>
            Add to cart
          </button>
        </article>
      ))}
    </div>
  );
}
