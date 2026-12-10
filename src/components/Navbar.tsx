
type NavbarProps = {
  cartCount: number
  onOpenCart: () => void
}

function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        YStore<span>.</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#products">Shop</a>
        <a href="#about">About</a>
      </nav>

      <button
        className="cart-button"
        type="button"
        onClick={onOpenCart}
        aria-label={`Open shopping cart with ${cartCount} items`}
      >
        🛒 My Cart
        <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  )
}

export default Navbar
