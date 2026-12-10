
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import ProductSection from './components/ProductSection'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import { useState, type FormEvent } from 'react'
import { products } from './data/products'
import './App.css'

function App() {
  // APPLICATION STATES
  const [cart, setCart] = useState<number[]>([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // CALCULATE CART TOTAL
  const cartTotal = cart.reduce((total, productId) => {
    const product = products.find((item) => item.id === productId)
    return total + (product?.price ?? 0)
  }, 0)

  // ADD PRODUCT TO CART
  function addToCart(productId: number) {
    setCart((currentCart) => [...currentCart, productId])
  }

  // REMOVE PRODUCT FROM CART
  function removeFromCart(indexToRemove: number) {
    setCart((currentCart) =>
      currentCart.filter((_, index) => index !== indexToRemove)
    )
  }

  // SUBMIT CHECKOUT FORM
  function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setOrderPlaced(true)
    setCart([])
    setShowCheckout(false)
  }

  // OPEN SHOPPING CART
  function openCart() {
    setShowCart(true)
    setOrderPlaced(false)
    setShowCheckout(false)
  }

  return (
    <div className="app">
      {/* SKIP LINK */}
      <a href="#products" className="skip-link">
        Skip to products
      </a>

      {/* NAVIGATION */}
      <Navbar
        cartCount={cart.length}
        onOpenCart={openCart}
      />

      <main>
        {/* HERO SECTION */}
        <Hero />

        {/* FEATURES */}
        <Features />

        {/* PRODUCT COLLECTION */}
        <ProductSection onAddToCart={addToCart} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* SHOPPING CART */}
      <CartDrawer
        cart={cart}
        products={products}
        cartTotal={cartTotal}
        showCart={showCart}
        showCheckout={showCheckout}
        orderPlaced={orderPlaced}
        onClose={() => setShowCart(false)}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
        onShowCheckout={() => setShowCheckout(true)}
        onHideCheckout={() => setShowCheckout(false)}
        onContinueShopping={() => {
          setShowCart(false)
          setOrderPlaced(false)
        }}
      />
    </div>
  )
}

export default App
