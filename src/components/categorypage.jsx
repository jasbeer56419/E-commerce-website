import { useNavigate } from "react-router-dom";
import "./categorypage.css";
import { useState } from "react";

import saree from "../assets/categorysaree.webp";
import saree2 from "../assets/categorysaree2.webp";

import lehenga from "../assets/categoryLahenga.webp";
import lehenga2 from "../assets/categoryLahenga2.webp";

import suit from "../assets/categorySuit.webp";
import suit2 from "../assets/categorysuit2.webp";

import bridal from "../assets/categoryBridal.webp";
import bridal2 from "../assets/categoryBridal2.webp";

import Header from "../components/Headertop";
import Footer from "../components/footer";

import { getAuth } from "firebase/auth";
import { doc, updateDoc, deleteField } from "firebase/firestore";
import { db } from "../firebase";

import { collection, getDocs } from "firebase/firestore";
import { useEffect } from "react";


function CategoryPage({ title }) {
  const navigate = useNavigate(); 
  const [openFilter, setOpenFilter] = useState(null);

  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState({});
  const [products, setProducts] = useState([]);
  const [imageIndexes, setImageIndexes] = useState({});
 
  

  
 
  const updateQuantity = async (productId, value) => {
  const user = getAuth().currentUser;

  if (!user) return;

  const newQty = Math.max(
    0,
    (quantities[productId] || 0) + value
  );

  setQuantities((prev) => ({
    ...prev,
    [productId]: newQty,
  }));

  const userRef = doc(db, "users", user.uid);

  if (newQty === 0) {
    await updateDoc(userRef, {
      [`cart.${productId}`]: deleteField(),
    });
  } else {
    await updateDoc(userRef, {
      [`cart.${productId}.quantity`]: newQty,
    });
  }
};
  

const addToCart = async (product, img) => {
  const user = getAuth().currentUser;

  if (!user) {
    alert("Login required");
    return;
  }

  
  setQuantities((prev) => ({
  ...prev,
  [product.id]: 1,
}));

  const userRef = doc(db, "users", user.uid);

  await updateDoc(userRef, {
    
    [`cart.${product.id}`]: {
  productId: product.id,
  image: img,
  name: product.name,
  price: product.price,
  quantity: 1,
},
  });
};
  

  


useEffect(() => {
  const fetchProducts = async () => {
    try {
      const snapshot = await getDocs(
        collection(db, "products")
      );

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchProducts();
}, []);

const filteredProducts = products.filter(
  (product) =>
    product.category?.toLowerCase() ===
    title.toLowerCase()
);

useEffect(() => {

  const interval = setInterval(() => {

    setImageIndexes((prev) => {

      const updated = { ...prev };

      filteredProducts.forEach((product, index) => {

        updated[index] =
          ((prev[index] || 0) + 1) %
          (product.images?.length || 1);

      });

      return updated;
    });

  }, 2000);

  return () => clearInterval(interval);

}, [filteredProducts]);



const totalItems = Object.values(quantities).reduce(
  (sum, qty) => sum + qty,
  0
);
  return (
    <div className="catergory">
      <Header />

      <section className="category-page">
        <h1>{title} Collection</h1>

<div className="category-hero-text">
  
  <p>
  Explore premium designer {title.toLowerCase()}
  crafted for weddings, festivals and special occasions.
</p>
  <div className="category-stats">
  <span>✨ 20+ Designs • 🚚 Free Delivery • ⭐ 4.9 Rating</span>
</div>
  
</div>

<div className="filter-bar">

  <div className="filter-left">
    <h3>Showing Luxury Collection</h3>
    <p>Discover handcrafted premium outfits</p>
  </div>

  <div className="filter-right">

    <div className="filter-dropdown">
      <button
        onClick={() =>
          setOpenFilter(
            openFilter === "category" ? null : "category"
          )
        }
      >
        Category 
      </button>

      {openFilter === "category" && (
        <div className="dropdown-menu">
          <p>Sarees</p>
          <p>Lehengas</p>
          <p>Suits</p>
          <p>Bridal</p>
        </div>
      )}
    </div>

    <div className="filter-dropdown">
      <button
        onClick={() =>
          setOpenFilter(
            openFilter === "color" ? null : "color"
          )
        }
      >
        Color 
      </button>

      {openFilter === "color" && (
        <div className="dropdown-menu">
          <p>Red</p>
          <p>Pink</p>
          <p>Green</p>
          <p>Black</p>
        </div>
      )}
    </div>

    <button className="filter-icon-btn">
      ⚙️ Filters
    </button>

  </div>

</div>

        <div className="products-grid">
          
          {filteredProducts.map((product, index) => (
            <div className="product-card" key={index}>
            
            <span className="discount-badge">
  
  {product.discount}% OFF
</span>

<button
  className={`wishlist-btn1 ${
    wishlist[index] ? "active" : ""
  }`}
  onClick={() =>
    setWishlist((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }
>
  ♥
</button>


<div className="product-images">
    <img
  src={
    product.images?.[
      imageIndexes[index] || 0
    ]
  }
  alt={product.name}
  onClick={() => navigate(`/product/${product.id}`)}
/>

</div>

              <div className="product-info">
                
                <h3>{product.name}</h3>

                <div className="rating">
                  ⭐⭐⭐⭐⭐
                  <span> (124)</span>
                </div>

                
                
                <p className="price">
  ₹{product.price}

  <span className="old-price">
    ₹{product.oldPrice}
  </span>
</p>

                
               
               {quantities[product.id] > 0 ? (
  <>
    
    <div className="quantity-selector">
  
 

<button
  onClick={() =>
    updateQuantity(product.id, -1)
  }
>
  -</button>

 
 <span>{quantities[product.id]}</span>

 
 
 

<button
  onClick={() =>
    
    updateQuantity(product.id, 1)
  }
>
  +
</button>


</div>
  </>
) : (
 
  
  
 
  
  <button
  className="shop-btn"
  onClick={() => addToCart(product, product.images?.[0])}
>
  ADD TO CART
</button>


)}
              </div>
            </div>
          ))}
        </div>
        {totalItems > 0 && (
  <div className="floating-cart">
    <div className="cart-icon">🛒</div>

    <div className="cart-count">
      {totalItems}
    </div>

    
    <button
  className="floating-cart-btn"
  onClick={() => navigate("/cart")}
>
  CHECKOUT →
</button>

  </div>
)}
        
      </section>



      
    </div>
  );
}

  export default CategoryPage;
