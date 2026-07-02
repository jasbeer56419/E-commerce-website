import { useEffect, useState } from "react";
import { db } from "../firebase";

import {
  collection,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

import "./AdminOrderStatus.css";

function AdminOrderStatus() {
  const [orders, setOrders] = useState([]);
  const [openOrder, setOpenOrder] = useState(null);

  const fetchOrders = async () => {
    const snapshot = await getDocs(
      collection(db, "orders")
    );

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (
    orderId,
    newStatus
  ) => {
    await updateDoc(
      doc(db, "orders", orderId),
      {
        status: newStatus,
      }
    );

    fetchOrders();
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (o) => o.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  const cancelledOrders = orders.filter(
    (o) => o.status === "Cancelled"
  ).length;

  return (
    <div className="admin-orders">
      <h1>Order Management</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{totalOrders}</h3>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h3>{pendingOrders}</h3>
          <p>Pending Orders</p>
        </div>

        <div className="stat-card">
          <h3>{deliveredOrders}</h3>
          <p>Delivered Orders</p>
        </div>

        <div className="stat-card">
          <h3>{cancelledOrders}</h3>
          <p>Cancelled Orders</p>
        </div>
      </div>

      {orders.map((order) => (
        <div
          key={order.id}
          className="order-card"
        >
          <div className="order-summary">

            <div className="summary-info">

              <span className="customer-name">
                {order.customerName}
              </span>

              <span className="order-text">
                Order ID: {order.id}
              </span>

              <span className="mobile-text">
                {order.mobile}
              </span>

              <span className="price">
                ₹{order.totalPrice}
              </span>

              <span
                className={`status-badge ${order.status}`}
              >
                {order.status}
              </span>

            </div>

            <button
              className="view-btn"
              onClick={() =>
                setOpenOrder(
                  openOrder === order.id
                    ? null
                    : order.id
                )
              }
            >
              {openOrder === order.id
                ? "Hide ▲"
                : "View ▼"}
            </button>
          </div>

          {openOrder === order.id && (
            <div className="order-details">

              <div className="customer-box">
                <h3>Customer Information</h3>

                <div className="info-row">
                  <span>Email</span>
                  <strong>{order.email}</strong>
                </div>

                <div className="info-row">
                  <span>Mobile</span>
                  <strong>{order.mobile}</strong>
                </div>

                <div className="info-row">
                  <span>Address</span>
                  <strong>{order.address}</strong>
                </div>

                <div className="info-row">
                  <span>Pincode</span>
                  <strong>{order.pincode}</strong>
                </div>

                <div className="info-row">
                  <span>Payment</span>
                  <strong>
                    {order.paymentMethod}
                  </strong>
                </div>
              </div>

              <div className="products-box">
                <h3>Ordered Products</h3>

                {order.items?.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="product-item"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="product-details">
                        <h4>{item.name}</h4>

                        <p>
                          ₹{item.price}
                        </p>

                        <p>
                          Qty:{" "}
                          {item.quantity}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="order-footer">
                <select
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(
                      order.id,
                      e.target.value
                    )
                  }
                >
                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Confirmed">
                    Confirmed
                  </option>

                  <option value="Packed">
                    Packed
                  </option>

                  <option value="Shipped">
                    Shipped
                  </option>

                  <option value="Delivered">
                    Delivered
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>
              </div>

            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminOrderStatus;
