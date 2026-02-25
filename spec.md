# Specification

## Summary
**Goal:** Launch a basic single-product storefront to sell moringa powder with cart, checkout, order storage, and an admin orders view.

**Planned changes:**
- Build a responsive homepage showcasing one moringa powder product (name, short description, price, key benefits) with a primary Buy/Add to cart CTA.
- Implement a simple cart for the single product (add to cart, adjust quantity, view totals) and navigation to checkout.
- Create a checkout form collecting full name, email, phone, shipping address, and optional order notes with required-field validation.
- Add order confirmation screen showing an order identifier after successful submission.
- Implement backend APIs to create and list orders, persisting orders in canister stable storage (single Motoko actor).
- Connect checkout submission to the backend create-order API with loading, success, and error states; clear cart on success.
- Add a read-only admin orders page gated by Internet Identity sign-in.
- Apply a cohesive natural/earthy visual theme across pages (avoid blue/purple as primary colors).
- Add and reference generated static brand/product images from `frontend/public/assets/generated`.

**User-visible outcome:** Shoppers can view moringa powder, add it to a cart, checkout by entering shipping/contact details, and receive an order confirmation; admins can sign in to view submitted orders.
