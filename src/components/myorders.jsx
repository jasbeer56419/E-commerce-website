import "./myorders.css";

import Header from "./Headertop";
import Footer from "./footer";

import { useState, useEffect } from "react";

import { db } from "../firebase";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { getAuth } from "firebase/auth";


function MyOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
  const fetchOrders = async () => {
    const user = getAuth().currentUser;

    if (!user) return;

    const snapshot = await getDocs(
      collection(db, "orders")
    );

    const data = snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .filter(
        (order) => order.userId === user.uid
      );

    setOrders(data);
  };

  fetchOrders();
}, []);

  
  
  return (
    <>
      <Header />

      <div className="orders-page">

        <div className="orders-hero">
          <h1>My Orders</h1>
          <p>Track and manage your luxury purchases</p>
        </div>

        <div className="orders-container">

          {orders.map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-image">
               
               <img
  src={order.items?.[0]?.image}
  alt=""
/>
              </div>

              <div className="order-details">
                
                <h2>
  {order.items?.[0]?.name}
</h2>

                <p>
                  <strong>Order ID:</strong> {order.id}
                </p>

                <p>
                 
                 <strong>Status:</strong> {order.status}
                </p>

                
                <h3>
  ₹{order.totalPrice}
</h3>
              </div>

              <div className="order-actions">

                <span
                  className={`status ${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>

                <button className="track-btn">
                  Track Order
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default MyOrders;