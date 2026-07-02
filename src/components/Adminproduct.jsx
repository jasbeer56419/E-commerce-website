import "./AdminProduct.css";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";

function AdminProduct() {

  const [productName, setProductName] = useState("");
  const [slug, setSlug] = useState("");

  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
 
  const [images, setImages] = useState("");
  const [sizes, setSizes] = useState("");
  const [colors, setColors] = useState("");
  const [fabric, setFabric] = useState("");
  const [brand, setBrand] = useState("");
  const [sku, setSku] = useState("");
  const [stock, setStock] = useState("");
  
  
  const [description, setDescription] = useState("");

  const [featured, setFeatured] = useState(false);
  const [trending, setTrending] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [discount, setDiscount] = useState(0);

  
  // 🔥 generate slug
  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
  };

  const calculateDiscount = (price, oldPrice) => {
  if (!price || !oldPrice || oldPrice <= price) return 0;

  const diff = oldPrice - price;
  return Math.round((diff / oldPrice) * 100);
};
  // 🔥 load categories from Firebase
  useEffect(() => {
    const fetchCategories = async () => {
      const snap = await getDocs(collection(db, "categories"));
      const list = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCategories(list);
    };

    fetchCategories();
  }, []);

  // 🔥 save product
  const handleSave = async () => {

    if (!productName || !price || !images || !category) {
      alert("Required fields missing");
      return;
    }

    try {
      await addDoc(collection(db, "products"), {
        name: productName,
        slug: slug || generateSlug(productName),

        category,
        price: Number(price),

        images: images.split(",").map(img => img.trim()),
        oldPrice: Number(oldPrice || 0),

        
        sizes: sizes.split(","),
        colors: colors.split(","),

        fabric,
        brand,
        sku,
        stock: Number(stock || 0),
        discount: Number(discount || 0),

        featured,
        trending,
        newArrival,

        description,
        createdAt: new Date()
      });

      alert("Product Saved Successfully!");

      // reset
      setProductName("");
      setSlug("");
      setCategory("");
      setPrice("");
      setOldPrice("");
      setImages("");
      setSizes("");
      setColors("");
      setFabric("");
      setBrand("");
      setSku("");
      setStock("");
      setDiscount(0);
      setDescription("");
      setFeatured(false);
      setTrending(false);
      setNewArrival(false);

    } catch (err) {
      console.log(err);
      alert("Error saving product");
    }
  };

  return (
    <div className="admin-product">

      <div className="admin-product-topbar">
        <h1>Product Management</h1>

        <button className="add-product-btn">
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="product-form">

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => {
            setProductName(e.target.value);
            setSlug(generateSlug(e.target.value));
          }}
        />

        <input
          type="text"
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <input
  type="text"
  placeholder="Image URLs (comma separated)"
  value={images}
  onChange={(e) => setImages(e.target.value)}
/>

        {/* 🔥 CATEGORY DROPDOWN FROM FIREBASE */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

      
      <input
  type="number"
  placeholder="Price"
  value={price}
  onChange={(e) => {
    const value = Number(e.target.value);
    setPrice(value);
    setDiscount(calculateDiscount(value, oldPrice));
  }}
/>

        
        <input
  type="number"
  placeholder="Old Price"
  value={oldPrice}
  onChange={(e) => {
    const value = Number(e.target.value);
    setOldPrice(value);
    setDiscount(calculateDiscount(price, value));
  }}
/>
      
      

        <input
          type="text"
          placeholder="Sizes (S,M,L)"
          value={sizes}
          onChange={(e) => setSizes(e.target.value)}
        />

        <input
          type="text"
          placeholder="Colors"
          value={colors}
          onChange={(e) => setColors(e.target.value)}
        />

        <input
          type="text"
          placeholder="Fabric"
          value={fabric}
          onChange={(e) => setFabric(e.target.value)}
        />

        <input
          type="text"
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          type="text"
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        
        <input
  type="number"
  placeholder="Discount %"
  value={discount}
  readOnly
/>

        <div className="checkbox-group">

          <label>
            <input type="checkbox" checked={featured}
              onChange={(e) => setFeatured(e.target.checked)} />
            Featured
          </label>

          <label>
            <input type="checkbox" checked={trending}
              onChange={(e) => setTrending(e.target.checked)} />
            Trending
          </label>

          <label>
            <input type="checkbox" checked={newArrival}
              onChange={(e) => setNewArrival(e.target.checked)} />
            New Arrival
          </label>

        </div>

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="save-product-btn" onClick={handleSave}>
          Save Product
        </button>

      </div>

    </div>
  );
}

export default AdminProduct;
