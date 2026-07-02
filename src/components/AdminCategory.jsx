import "./AdminCategory.css";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";
import { db } from "../firebase";

function AdminCategory() {

  const [categoryName, setCategoryName] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState("");
  const [position, setPosition] = useState("");
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch Categories
  const fetchCategories = async () => {
    try {

      const snapshot = await getDocs(
        collection(db, "categories")
      );

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCategories(data);

    } catch (error) {
      console.log(error);
    }
  };

  // Load Categories
  useEffect(() => {
    fetchCategories();
  }, []);

  // Add Category
  
  const addCategory = async () => {

  try {

    if (!categoryName || !slug) {
      alert("Fill all fields");
      return;
    }

    // EDIT MODE
    if (editId) {

      await updateDoc(
        doc(db, "categories", editId),
        {
          name: categoryName,
          slug: slug,
          image: image,
          position: Number(position),
        }
      );

      alert("Category Updated");

      setEditId(null);

    }

    // ADD MODE
    else {

      await addDoc(
        collection(db, "categories"),
        {
          name: categoryName,
          slug: slug,
          image: image,
          position: Number(position),
        }
      );

      alert("Category Added");
    }

    setCategoryName("");
    setSlug("");
    setImage("");
    setPosition("");

    fetchCategories();

  } catch (error) {

    console.log(error);

  }
};

  // Delete Category
  const deleteCategory = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {

      await deleteDoc(
        doc(db, "categories", id)
      );

      fetchCategories();

      alert("Category Deleted");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-category">

      <div className="category-form">

        <input
          type="text"
          placeholder="Category Name"
          value={categoryName}
          onChange={(e) =>
            setCategoryName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Slug"
          value={slug}
          onChange={(e) =>
            setSlug(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) =>
            setImage(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Position"
          value={position}
          onChange={(e) =>
            setPosition(e.target.value)
          }
        />

        <button onClick={addCategory}>
          Save Category
        </button>

      </div>

      <div className="admin-topbar">

        <h1>Category Management</h1>
        <div className="total-products">
  Total Categories: {categories.length}
</div>

       
       <button
  className="add-category-btn"
  onClick={() => {
    setEditId(null);
    setCategoryName("");
    setSlug("");
    setImage("");
    setPosition("");
  }}
>
  <Plus size={18} />
  Add Category
</button>

      </div>

      <div className="category-table">

        <div className="table-header">
          <span>#</span>
          <span>Image</span>
          <span>Category Name</span>
          <span>Slug</span>
          <span>Position</span>
          <span>Products</span>
          <span>Actions</span>
        </div>

       
       {categories.map((item, index) => (
  
 
  <div className="table-row" key={item.id}>
  <span>{index + 1}</span>

  {item.image ? (
    <img src={item.image} alt={item.name} />
  ) : (
    <span>No Image</span>
  )}

  <span>{item.name}</span>
  <span>{item.slug}</span>
  <span>{item.position}</span>

  <span>0</span>

  
  <div className="actions">
  <button
    onClick={() => {
      setEditId(item.id);
      setCategoryName(item.name);
      setSlug(item.slug);
      setImage(item.image || "");
      setPosition(item.position || "");
    }}
  >
    <Pencil size={16} />
  </button>

  <button
    onClick={() => deleteCategory(item.id)}
  >
    <Trash2 size={16} />
  </button>
</div>
</div>
))}
       
      </div>

    </div>
  );
}

export default AdminCategory;
