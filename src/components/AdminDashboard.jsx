import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

 
  const pages = [
  {
    title: "Category Management",
    path: "/admin/category",
  },
  {
    title: "Product Management",
    path: "/admin/product",
  },
  {
    title: "Product View",
    path: "/admin-products",
  },
  {
    title: "Order Status",
    path: "/admin/orders",
  },
  {
    title: "Orders Report",
    path: "/admin-report",
  },
];

  return (
    <div className="admin-dashboard">
      <h1>VASTRAM Admin Dashboard</h1>

      <div className="dashboard-grid">
        {pages.map((page, index) => (
          <div
            key={index}
            className="dashboard-card"
            onClick={() => navigate(page.path)}
          >
            <h3>{page.title}</h3>
            <button>Open</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;