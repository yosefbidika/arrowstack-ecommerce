
import type { FormEvent } from 'react'
import type { Product } from '../data/products'

type CartDrawerProps = {
  cart: number[]
  products: Product[]
  cartTotal: number
  showCart: boolean
  showCheckout: boolean
  orderPlaced: boolean
  onClose: () => void
  onRemove: (index: number) => void
  onCheckout: (event: FormEvent<HTMLFormElement>) => void
  onShowCheckout: () => void
  onHideCheckout: () => void
  onContinueShopping: () => void
}

function CartDrawer({
  cart,
  products,
  cartTotal,
  showCart,
  showCheckout,
  orderPlaced,
  onClose,
  onRemove,
  onCheckout,
  onShowCheckout,
  onHideCheckout,
  onContinueShopping,
}: CartDrawerProps) {
  if (!showCart) return null

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(event) => event.stopPropagation()}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
      >
        <div className="cart-heading">
          <div>
            <span className="section-tag">YOUR SELECTION</span>
            <h2>Shopping Cart ({cart.length})</h2>
          </div>

          <button
            className="close-cart"
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
          >
            ✕
          </button>
        </div>

        {/* ORDER SUCCESS */}
        {orderPlaced ? (
          <div
            className="checkout-success"
            role="status"
            aria-live="polite"
          >
            <div className="success-icon">✓</div>

            <h3>Order Submitted Successfully!</h3>

            <p>
              Thank you for shopping with YStore. Your demo order has
              been submitted successfully.
            </p>

            <button type="button" onClick={onContinueShopping}>
              Continue Shopping
            </button>
          </div>
        ) : cart.length === 0 ? (
          /* EMPTY CART */
          <div className="cart-empty">
            <span>🛒</span>
            <h3>Your cart is empty</h3>
            <p>
              Explore our collection and add your favorite products.
            </p>

            <button type="button" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* CART ITEMS */}
            <div className="cart-items">
              {cart.map((productId, index) => {
                const product = products.find(
                  (item) => item.id === productId
                )

                if (!product) return null

                return (
                  <div
                    className="cart-item"
                    key={`${productId}-${index}`}
                  >
                    <img src={product.image} alt={product.name} />

                    <div className="cart-item-info">
                      <h3>{product.name}</h3>
                      <p>${product.price.toFixed(2)}</p>

                      <button
                        type="button"
                        onClick={() => onRemove(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* CART SUMMARY */}
            <div className="cart-summary">
              <div className="cart-total">
                <span>Total</span>
                <strong>${cartTotal.toFixed(2)}</strong>
              </div>

              {!showCheckout ? (
                <button
                  className="checkout-button"
                  type="button"
                  onClick={onShowCheckout}
                >
                  Continue to Checkout →
                </button>
              ) : (
                /* CHECKOUT FORM */
                <form
                  className="checkout-form"
                  onSubmit={onCheckout}
                >
                  <h3>Customer Information</h3>

                  <label htmlFor="customer-name">Full Name</label>
                  <input
                    id="customer-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    minLength={3}
                  />

                  <label htmlFor="customer-email">Email Address</label>
                  <input
                    id="customer-email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    required
                  />

                  <label htmlFor="customer-phone">Phone Number</label>
                  <input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    placeholder="+251 9XX XXX XXX"
                    pattern="[+]?[0-9 ()-]{9,20}"
                    title="Enter a valid phone number."
                    required
                  />

                  <label htmlFor="customer-address">
                    Delivery Address
                  </label>
                  <textarea
                    id="customer-address"
                    name="address"
                    placeholder="Enter your complete delivery address"
                    rows={3}
                    required
                    minLength={5}
                  />

                  <button className="checkout-button" type="submit">
                    Submit Order →
                  </button>

                  <button
                    className="continue-shopping"
                    type="button"
                    onClick={onHideCheckout}
                  >
                    Back to Cart
                  </button>
                </form>
              )}

              {!showCheckout && (
                <button
                  className="continue-shopping"
                  type="button"
                  onClick={onClose}
                >
                  Continue Shopping
                </button>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
