import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import {getAuth, onAuthStateChanged } from "firebase/auth";

import "./cartpage.css";
import Header from "../components/Headertop";
import Footer from "../components/footer";

function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  // ===============================
  // UPDATE QUANTITY
  // ===============================
  const updateQuantity = async (productId, newQuantity) => {
    const user = getAuth().currentUser;
    if (!user) return;

    const userRef = doc(db, "users", user.uid);

    try {
      await updateDoc(userRef, {
        [`cart.${productId}.quantity`]: newQuantity,
      });

      setCartItems((prev) =>
        prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    } catch (err) {
      console.error("Quantity update error:", err);
    }
  };

  // ===============================
  // FETCH CART
  // ===============================

  useEffect(() => {
  const auth = getAuth();

  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (!user) {
      setCartItems([]);
      return;
    }

    try {
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();

        const cart = data.cart || {};

        const cartArray = Object.entries(cart).map(
          ([key, value]) => ({
            productId: key,
            ...value,
          })
        );

        setCartItems(cartArray);
      }
    } catch (error) {
      console.error("Cart fetch error:", error);
    }
  });

  return () => unsubscribe();
}, []);

  // ===============================
  // TOTAL CALCULATION
  // ===============================
  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + (item.price || 0) * (item.quantity || 1),
    0
  );

  // ===============================
  // EMPTY CART UI FIX
  // ===============================
  if (cartItems.length === 0) {
    return (
      <>
        <Header />
        <section className="cart-page">
          <div className="cart-banner">
            <h1>Shopping Bag</h1>
            <p>Your cart is empty</p>
          </div>

          <div className="empty-cart">
            <h2>No items found 🛒</h2>
            <button onClick={() => navigate("/")}>
              Continue Shopping
            </button>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  // ===============================
  // MAIN UI
  // ===============================
  return (
    <>
      <Header />

      <section className="cart-page">
        <div className="cart-banner">
          <h1>Shopping Bag</h1>
          <p>Luxury Fashion Selected For You</p>
        </div>

        <div className="cart-container">
          {/* ================= CART ITEMS ================= */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-card" key={item.productId}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>

                  <p>Size: {item.size || "N/A"}</p>
                  <p>Color: {item.color || "N/A"}</p>

                  <div className="cart-qty">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          Math.max(1, (item.quantity || 1) - 1)
                        )
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity || 1}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          (item.quantity || 1) + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-price">
                  ₹{item.price}
                </div>
              </div>
            ))}
          </div>

          {/* ================= SUMMARY ================= */}
          <div className="summary-card">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal ({totalItems} Item)</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>

            <div className="summary-row discount">
              <span>Luxury Discount</span>
              <span>₹0</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>FREE</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Payable</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>

            <div className="you-save">
              ✨ Premium Delivery Included
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              PROCEED TO CHECKOUT
            </button>

            <p className="secure-note">
              🔒 Secure Payments • Free Premium Delivery • Easy Returns
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default CartPage;
