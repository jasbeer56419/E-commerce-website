import "./checkoutpage.css";
import Header from "../components/Headertop";
import Footer from "../components/footer";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { db } from "../firebase";

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { getAuth } from "firebase/auth";

function CheckoutPage() {

const navigate = useNavigate();

const [cartItems, setCartItems] = useState([]);
const [totalPrice, setTotalPrice] = useState(0);

const [name, setName] = useState("");
const [mobile, setMobile] = useState("");
const [email, setEmail] = useState("");
const [address, setAddress] = useState("");
const [pincode, setPincode] = useState("");

const [payment, setPayment] = useState("Cash On Delivery");

useEffect(() => {
  const fetchCart = async () => {
    const user = getAuth().currentUser;

    if (!user) return;

    const userRef = doc(db, "users", user.uid);

    const snap = await getDoc(userRef);

    if (!snap.exists()) return;

   
    const cart = snap.data().cart || {};

const items = Object.entries(cart).map(
  ([productId, item]) => ({
    productId,
    ...item,
  })
);

setCartItems(items);

    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    setTotalPrice(total);
  };

  fetchCart();
}, []);

const placeOrder = async () => {
  try {
    const user = getAuth().currentUser;

    if (!user) {
      alert("Please Login First");
      return;
    }

    const orderId = Date.now().toString();

    if (
  !name ||
  !mobile ||
  !email ||
  !address ||
  !pincode
) {
  alert("Please fill all fields");
  return;
}

    console.log(cartItems);

    
    await setDoc(doc(db, "orders", orderId), {
  userId: user.uid,

  customerName: name,
  mobile,
  email,
  address,
  pincode,

  items: cartItems,

  totalPrice,

  paymentMethod: payment,

  createdAt: serverTimestamp(),

  status: "Pending",
});

await updateDoc(
  doc(db, "users", user.uid),
  {
    cart: {}
  }
);
    alert("Order Placed Successfully");
  } catch (error) {
    console.error(error);
    alert("Order Failed");
  }
};

  return (
    <>
      <Header />

      <section className="checkout-page">

        <div className="checkout-banner">
          <h1>Secure Checkout</h1>
          <p>Complete your luxury fashion purchase</p>
        </div>

        <div className="checkout-container">

          {/* Shipping Address */}
          <div className="checkout-card payment-card">
            <h2>Shipping Address</h2>

            
            <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
            
            <input
  type="text"
  placeholder="Mobile Number"
  value={mobile}
  onChange={(e) => setMobile(e.target.value)}
/>
           
           <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
            
            <textarea
  placeholder="Full Address"
  value={address}
  onChange={(e) => setAddress(e.target.value)}
></textarea>
          
          <input
  type="text"
  placeholder="Pincode"
  value={pincode}
  onChange={(e) => setPincode(e.target.value)}
/>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>

<div className="summary-row">
  <span>Subtotal</span>
  <span>₹{totalPrice.toLocaleString()}</span>
</div>

<div className="summary-row discount">
  <span>Discount</span>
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

           
           <button
  className="place-order-btn"
  onClick={placeOrder}
>
  PLACE ORDER
</button>

          </div>

          {/* Payment Method */}
          <div className="checkout-card">
            <h2>Payment Method</h2>

            <div className="payment-methods">

              <label>
                <input type="radio" name="payment" />
                Credit / Debit Card
              </label>

              <label>
                <input type="radio" name="payment" />
                UPI Payment
              </label>

              <label>
                <input type="radio" name="payment" />
                Net Banking
              </label>

              <label>
                <input type="radio" name="payment" />
                Cash On Delivery
              </label>

            </div>
          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default CheckoutPage;
