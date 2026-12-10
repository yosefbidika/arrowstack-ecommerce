
import { useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import ProductCard from './ProductCard'

type ProductSectionProps = {
  onAddToCart: (productId: number) => void
}

function ProductSection({ onAddToCart }: ProductSectionProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  // Initial product loading
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (products.length === 0) {
        setLoadError(true)
      }

      setIsLoading(false)
    }, 700)

    return () => window.clearTimeout(timer)
  }, [])

  // Product categories
  const categories = [
    'All',
    ...Array.from(new Set(products.map((product) => product.category))),
  ]

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === 'All' || product.category === category

      return matchesSearch && matchesCategory
    })

    if (sort === 'low') {
      result = [...result].sort((a, b) => a.price - b.price)
    } else if (sort === 'high') {
      result = [...result].sort((a, b) => b.price - a.price)
    } else if (sort === 'name') {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      )
    }

    return result
  }, [search, category, sort])

  // Retry product loading
  function retryLoading() {
    setLoadError(false)
    setIsLoading(true)

    window.setTimeout(() => {
      if (products.length === 0) {
        setLoadError(true)
      }

      setIsLoading(false)
    }, 700)
  }

  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <div>
          <span className="section-tag">OUR COLLECTION</span>
          <h2>Explore Our Products</h2>
          <p>Find something special for your everyday needs.</p>
        </div>

        <span className="product-count">
          {filteredProducts.length} products
        </span>
      </div>

      {/* Search and sort */}
      <div className="shop-controls">
        <div className="search-box">
          <span>⌕</span>

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search products"
          />
        </div>

        <select
          className="sort-select"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      {/* Category filters */}
      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`category-button ${
              category === item ? 'active' : ''
            }`}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Product states */}
      {isLoading ? (
        <div className="products-loading" role="status">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : loadError ? (
        <div className="products-error" role="alert">
          <span>⚠️</span>
          <h3>Unable to Load Products</h3>
          <p>We couldn't find any product data. Please try again.</p>

          <button type="button" onClick={retryLoading}>
            Try Again
          </button>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products" role="status">
          <span>🔎</span>
          <h3>No products found</h3>
          <p>Try another search or select a different category.</p>

          <button
            type="button"
            onClick={() => {
              setSearch('')
              setCategory('All')
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  )
}

export default ProductSection
