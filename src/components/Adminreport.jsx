import "./AdminReport.css";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Firebase";



function AdminReport() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const ordersSnap = await getDocs(collection(db, "orders"));
      const productsSnap = await getDocs(collection(db, "products"));
      const usersSnap = await getDocs(collection(db, "users"));

      setOrders(
        ordersSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );

      setProducts(
        productsSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );

      setUsers(
        usersSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    } catch (error) {
      console.log(error);
    }
  };

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.totalPrice || 0),
    0
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const totalCustomers = new Set(
    orders.map((order) => order.userId)
  ).size;

  const totalProducts = products.length;

  const topProducts = {};

  orders.forEach((order) => {
    if (order.items) {
      order.items.forEach((item) => {
        topProducts[item.name] =
          (topProducts[item.name] || 0) + item.quantity;
      });
    }
  });

  const sortedProducts = Object.entries(topProducts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="admin-report">

      
      
      <h1>VASTRAM Admin Reports</h1>

      <div className="report-cards">

        <div className="report-card">
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>

        <div className="report-card">
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue.toLocaleString()}</p>
        </div>

        <div className="report-card">
          <h3>Total Customers</h3>
          <p>{totalCustomers}</p>
        </div>

        <div className="report-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="report-card">
          <h3>Pending Orders</h3>
          <p>{pendingOrders}</p>
        </div>

        <div className="report-card">
          <h3>Delivered Orders</h3>
          <p>{deliveredOrders}</p>
        </div>

      </div>

      <div className="revenue-box">
        <h2>Total Revenue Generated</h2>
        <p>₹{totalRevenue.toLocaleString()}</p>
      </div>

      <div className="analytics-grid">

        <div className="analytics-box">
          <h3>Order Analytics</h3>

          <div className="analytics-item">
            <span>Total Orders</span>
            <strong>{totalOrders}</strong>
          </div>

          <div className="analytics-item">
            <span>Pending Orders</span>
            <strong>{pendingOrders}</strong>
          </div>

          <div className="analytics-item">
            <span>Delivered Orders</span>
            <strong>{deliveredOrders}</strong>
          </div>
        </div>

        <div className="analytics-box">
          <h3>Store Analytics</h3>

          <div className="analytics-item">
            <span>Total Products</span>
            <strong>{totalProducts}</strong>
          </div>

          <div className="analytics-item">
            <span>Total Users</span>
            <strong>{users.length}</strong>
          </div>

          <div className="analytics-item">
            <span>Total Customers</span>
            <strong>{totalCustomers}</strong>
          </div>
        </div>

      </div>

      <div className="report-section">
        <h2>Top Selling Products</h2>

        {sortedProducts.length === 0 ? (
          <p>No sales yet</p>
        ) : (
          sortedProducts.map(([name, qty], index) => (
            <div
              key={index}
              className="analytics-item"
            >
              <span>{name}</span>
              <strong>{qty} Sold</strong>
            </div>
          ))
        )}
      </div>

      <div className="report-section">
        <h2>Recent Orders</h2>

        <div className="orders-table">
          <table>

            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {orders
                .slice()
                .reverse()
                .slice(0, 10)
                .map((order) => (
                  <tr key={order.id}>
                    <td>{order.customerName}</td>
                    <td>{order.email}</td>
                    <td>₹{order.totalPrice}</td>
                    <td>{order.paymentMethod}</td>
                    <td>
                      <span
                        className={`status-${order.status?.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}

            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default AdminReport;