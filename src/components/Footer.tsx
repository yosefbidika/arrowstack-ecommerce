
function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-content">
        <div>
          <a href="#home" className="logo footer-logo">
            YStore<span>.</span>
          </a>

          <p>Your everyday shopping destination.</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#about">About</a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 YStore. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
