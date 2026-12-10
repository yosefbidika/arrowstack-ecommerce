# YStore – Project 1 Testing Report

**Project:** Accessible E-Commerce Storefront  
**Developer:** Yosef Bidika Wayima  
**Testing Type:** Manual Functional, Accessibility, and Responsive Testing  
**Environment:** Web Browser

## 1. Testing Objective

The purpose of testing was to verify that YStore functions correctly, provides a usable shopping experience, and works across different screen sizes.

## 2. Functional Testing

| No. | Test Case | Expected Result | Result |
|---|---|---|---|
| 1 | Open homepage | Homepage loads correctly | PASS |
| 2 | Navigate website sections | Navigation works | PASS |
| 3 | Add product to cart | Cart count increases | PASS |
| 4 | Open shopping cart | Selected products appear | PASS |
| 5 | Remove product | Product is removed | PASS |
| 6 | Calculate cart total | Correct total is displayed | PASS |
| 7 | Submit empty checkout form | Required-field validation appears | PASS |
| 8 | Enter invalid email | Email validation appears | PASS |
| 9 | Submit valid checkout form | Order confirmation appears | PASS |
| 10 | Complete checkout | Cart becomes empty | PASS |

## 3. Responsive Testing

| Screen Size | Test | Result |
|---|---|---|
| Desktop | Layout and navigation | PASS |
| Tablet (768px) | Product layout and overflow | PASS |
| Mobile (375px) | Single-column product layout and overflow | PASS |

No horizontal scrolling was observed at the tested tablet and mobile widths.

## 4. Accessibility Testing

| Test | Expected Result | Result |
|---|---|---|
| Keyboard navigation | Interactive elements can receive focus | PASS |
| Skip link | Skip to products link appears on focus | PASS |
| Focus indicators | Visible focus outline appears | PASS |
| Form validation | Invalid input is identified | PASS |
| Reduced motion | Motion is reduced when requested by the operating system | PASS |

## 5. Browser Console Testing

The browser console was checked after refreshing the application.

**Observed result:** No red errors were observed during the manual check.

## 6. Deployment Testing

**Deployment Platform:** Vercel

**Live URL:** https://arrowstack-ecommerce.vercel.app/

The deployed website was opened and the main shopping and checkout functions were tested.

## 7. Known Limitations

- No real payment gateway is integrated.
- No backend database is connected.
- Product information is maintained in frontend data.
- Checkout is a demonstration flow and does not create a persistent order.

## 8. Testing Conclusion

The manual tests performed on YStore passed the listed functional, responsive, accessibility, and browser-console checks.

The application is deployed and available for demonstration.

**GitHub Repository:** https://github.com/yosefbidika/arrowstack-ecommerce

**Live Website:** https://arrowstack-ecommerce.vercel.app/