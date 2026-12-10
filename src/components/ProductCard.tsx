
type Product = {
  id: number
  name: string
  category: string
  description: string
  price: number
  image: string
}

type ProductCardProps = {
  product: Product
  onAddToCart: (productId: number) => void
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        <span className="product-badge">Featured</span>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">
          <strong className="product-price">
            ${product.price.toFixed(2)}
          </strong>

          <button
            className="add-button"
            type="button"
            onClick={() => onAddToCart(product.id)}
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
