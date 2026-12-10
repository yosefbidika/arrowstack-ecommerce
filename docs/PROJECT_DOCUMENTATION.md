# YStore – Project 1 Technical Documentation

**Developer:** Yosef Bidika Wayima  
**Project:** Accessible E-Commerce Storefront  
**Project Type:** Frontend Web Application  
**Status:** Completed and Deployed

## 1. Project Overview

YStore is a responsive e-commerce storefront designed to provide users with a simple and accessible online shopping experience.

Users can browse products, add items to a shopping cart, remove products, view the total price, and complete a demonstration checkout process.

The application was developed using React, TypeScript, Vite, and CSS.

## 2. Project Objectives

The main objectives were to:

- Build a responsive e-commerce interface.
- Create reusable React components.
- Implement shopping cart functionality.
- Provide client-side form validation.
- Support keyboard navigation and accessibility.
- Handle important application states.
- Maintain clean and organized source code.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React | Building reusable user interface components |
| TypeScript | Type safety and maintainable code |
| Vite | Development server and build tooling |
| CSS | Styling and responsive layouts |
| HTML5 | Application structure |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Production deployment |

## 4. System Features

### 4.1 Navigation
Users can navigate between the Home, Shop, and About sections and open the shopping cart.

### 4.2 Product Collection
The application displays products with images, names, descriptions, categories, and prices.

### 4.3 Shopping Cart
Users can:
- Add products to the cart.
- View the number of selected items.
- Remove products.
- View the calculated cart total.

### 4.4 Checkout
The checkout form collects customer information, including name, email, phone number, and delivery address.

Client-side validation helps prevent incomplete or invalid submissions.

### 4.5 Order Confirmation
After successful form submission, the application displays an order confirmation state and clears the shopping cart.

## 5. Component Architecture

The application uses reusable React components:

- `Navbar.tsx` – Navigation and cart count.
- `Hero.tsx` – Main introductory section.
- `Features.tsx` – Store features.
- `ProductCard.tsx` – Individual product display.
- `ProductSection.tsx` – Product collection.
- `CartDrawer.tsx` – Shopping cart and checkout.
- `Footer.tsx` – Footer information.

`App.tsx` manages the main application state and connects the components.

## 6. Accessibility

Accessibility considerations include:

- Skip navigation link.
- Keyboard-accessible interactive elements.
- Visible keyboard focus indicators.
- Semantic HTML elements.
- Accessible cart dialog labeling.
- Screen-reader announcements for order confirmation.
- Reduced-motion support.

## 7. Responsive Design

The layout supports desktop, tablet, and mobile screen sizes.

Responsive CSS adjusts the product grid and layout to fit smaller screens and prevent horizontal overflow.

## 8. Testing and Validation

The following manual tests were performed:

| Test | Expected Result |
|---|---|
| Open homepage | Homepage displays correctly |
| Navigate sections | Navigation works |
| Add product | Cart count increases |
| Remove product | Cart count decreases |
| Calculate total | Correct total is displayed |
| Submit empty form | Validation prevents submission |
| Enter invalid email | Browser validation appears |
| Submit valid form | Confirmation appears |
| Complete checkout | Cart is cleared |
| Keyboard navigation | Focus indicators are visible |
| Mobile responsiveness | Layout fits mobile screens |
| Browser console | No red errors observed |

## 9. Limitations

This is a frontend demonstration project.

- Checkout does not process real payments.
- No backend database is connected.
- Product data is stored locally in the application.
- Orders are not stored on a server.

## 10. Deployment

**Live Website:** https://arrowstack-ecommerce.vercel.app/

**GitHub Repository:** https://github.com/yosefbidika/arrowstack-ecommerce

The application is deployed to Vercel and its source code is maintained on GitHub.

## 11. Conclusion

YStore demonstrates the development of a responsive and accessible e-commerce storefront using modern frontend technologies.

The project strengthened practical skills in React, TypeScript, component design, state management, form validation, accessibility, responsive CSS, Git, GitHub, and deployment.