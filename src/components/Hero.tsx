
function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          YOUR EVERYDAY SHOPPING DESTINATION
        </span>

        <h1>
          Discover More.
          <br />
          <span>Shop Better.</span>
        </h1>

        <p className="hero-description">
          Find products you'll love at prices you'll appreciate.
          Enjoy a simple and convenient shopping experience with YStore.
        </p>

        <div className="hero-actions">
          <a href="#products" className="shop-button">
            Shop Now <span>→</span>
          </a>

          <a href="#products" className="learn-button">
            Explore Collection
          </a>
        </div>

        <div className="hero-benefits">
          <div>
            <strong>Quality</strong>
            <span>Selected products</span>
          </div>

          <div>
            <strong>Value</strong>
            <span>Affordable prices</span>
          </div>

          <div>
            <strong>Simple</strong>
            <span>Easy shopping</span>
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
          alt="Modern shopping store"
        />

        <div className="hero-image-label">
          <span>Discover your favorites</span>
          <strong>Welcome to YStore</strong>
        </div>
      </div>
    </section>
  )
}

export default Hero
