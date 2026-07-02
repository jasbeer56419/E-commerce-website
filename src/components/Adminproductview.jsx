import { useEffect, useState } from "react";
import { db } from "../firebase";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { Pencil, Trash2 } from "lucide-react";

import "./AdminProductView.css";

function AdminProductView() {
  const [products, setProducts] = useState([]);

  const [editingProduct, setEditingProduct] = useState(null);

  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editQuantity, setEditQuantity] = useState("");
  const [editFabric, setEditFabric] = useState("");
  const [editDiscount, setEditDiscount] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [editColor, setEditColor] = useState("");
const [editSize, setEditSize] = useState("");
const [editImages, setEditImages] = useState([]);
const [imgInput, setImgInput] = useState("");

  // ---------------- FETCH PRODUCTS ----------------
  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "products")
      );

      const productList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(productList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "products", id));

      setProducts(products.filter((item) => item.id !== id));

      alert("Product Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  // ---------------- UPDATE ----------------
  const handleUpdate = async () => {
    try {
      await updateDoc(doc(db, "products", editingProduct.id), {
        name: editName,
        price: Number(editPrice),
        category: editCategory,
        quantity: Number(editQuantity),
        fabric: editFabric,
        discount: Number(editDiscount),
        description: editDescription,
        slug: editSlug,
      });

      setProducts(
        products.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                name: editName,
                price: Number(editPrice),
                category: editCategory,
                quantity: Number(editQuantity),
                fabric: editFabric,
                discount: Number(editDiscount),
                description: editDescription,
                slug: editSlug,
              }
            : product
        )
      );

      setEditingProduct(null);
      alert("Product Updated Successfully");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <div className="admin-view">
      <h1>Admin Products</h1>
     
     <div className="total-products">
  Total Products: {products.length}
</div>

      {/* ---------------- EDIT BOX ---------------- */}
      {editingProduct && (
        <div className="edit-box">
          <h2>Edit Product</h2>

          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Product Name"
          />

          <input
            type="number"
            value={editPrice}
            onChange={(e) => setEditPrice(e.target.value)}
            placeholder="Price"
          />

          <input
  value={editColor}
  onChange={(e) => setEditColor(e.target.value)}
  placeholder="Color"
/>

<input
  value={editSize}
  onChange={(e) => setEditSize(e.target.value)}
  placeholder="Size"
/>

<div>
  <input
    type="text"
    placeholder="Add image URL"
    value={imgInput}
    onChange={(e) => setImgInput(e.target.value)}
  />

  <button
    type="button"
    onClick={() => {
      if (!imgInput.trim()) return;

      setEditImages([...editImages, imgInput]);
      setImgInput("");
    }}
  >
    Add Image
  </button>

  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
    {editImages.map((img, i) => (
      <div key={i} style={{ position: "relative" }}>
        <img
          src={img}
          width="60"
          height="60"
          style={{ objectFit: "cover" }}
        />

        <button
          type="button"
          onClick={() =>
            setEditImages(editImages.filter((_, index) => index !== i))
          }
        >
          ❌
        </button>
      </div>
    ))}
  </div>
</div>

          <input
            type="text"
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            placeholder="Category"
          />

          <input
            type="number"
            value={editQuantity}
            onChange={(e) => setEditQuantity(e.target.value)}
            placeholder="Quantity"
          />

          <input
            type="text"
            value={editFabric}
            onChange={(e) => setEditFabric(e.target.value)}
            placeholder="Fabric"
          />

          <input
            type="number"
            value={editDiscount}
            onChange={(e) => setEditDiscount(e.target.value)}
            placeholder="Discount %"
          />

          <input
            type="text"
            value={editSlug}
            onChange={(e) => setEditSlug(e.target.value)}
            placeholder="Slug"
          />

          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
          />

          <div className="edit-actions">
            <button onClick={handleUpdate}>Update</button>

            <button onClick={() => setEditingProduct(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ---------------- TABLE ---------------- */}
      <div className="table-container">
        <table className="product-table">
          <thead>
            <tr>
                <th>#</th>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Fabric</th>
              <th>Discount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
           
           {products.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="table-image"
                  />
                </td>

                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>₹{item.price}</td>
                <td>{item.quantity || 0}</td>
                <td>{item.fabric}</td>
                <td>{item.discount}%</td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="icon-btn edit-btn"
                      onClick={() => {
                        setEditingProduct(item);
                        setEditImages(item.images || []);  
                        setEditName(item.name || "");
                        setEditPrice(item.price || "");
                        setEditColor(item.color || "");
                        setEditSize(item.size || "");
                        setEditCategory(item.category || "");
                        setEditQuantity(item.quantity || "");
                        setEditFabric(item.fabric || "");
                        setEditDiscount(item.discount || "");
                        setEditDescription(item.description || "");
                        setEditSlug(item.slug || "");
                      }}
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      className="icon-btn delete-btn"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProductView;
