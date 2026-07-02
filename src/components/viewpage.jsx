import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import "./viewpage.css";




import HeaderTop from "./Headertop";
import Footer from "./footer";

import { db } from "../firebase";
import { doc,collection, getDoc,updateDoc,getDocs } from "firebase/firestore";

import { getAuth } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function ProductView() {
  const navigate = useNavigate();
  const { id } = useParams();

const [similarProducts, setSimilarProducts] = useState([]);
  const [product, setProduct] = useState({
  id: "",
  name: "",
  price: 0,
  oldPrice: 0,
  description: "",
  images: [],
  colors: [],
  category: "",
});
  const [mainImage, setMainImage] = useState("");
  
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
 

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productRef = doc(db, "products", id);

        const productSnap = await getDoc(productRef);

        if (productSnap.exists()) {
          const productData = {
            id: productSnap.id,
            ...productSnap.data(),
          };

          setProduct(productData);

          if (productData.images?.length) {
            setMainImage(productData.images[0]);
          }

          const productsSnapshot = await getDocs(
  collection(db, "products")
);

const allProducts = productsSnapshot.docs.map(
  (doc) => ({
    id: doc.id,
    ...doc.data(),
  })
);

const filtered = allProducts.filter(
  (item) =>
    item.category === productData.category &&
    item.id !== productData.id
);

setSimilarProducts(filtered);

          if (productData.colors?.length) {
  setSelectedColor(
    productData.colors[0]
  );
}
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {

  const fetchSimilarProducts = async () => {

    const snapshot = await getDocs(
      collection(db, "products")
    );

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    setSimilarProducts(
      data.filter(item => item.id !== id)
    );
  };

  fetchSimilarProducts();

}, [id]);

  const addToCart = async () => {
    
    if (!selectedSize) {
  alert("Please Select Size");
  return;
}




  const user = getAuth().currentUser;

  if (!user) {
    alert("Login Required");
    return;
  }

  const userRef = doc(db, "users", user.uid);

  
  await updateDoc(userRef, {
  [`cart.${product.id}`]: {
    productId: product.id,
    image: product.images?.[0],
    name: product.name,
    price: product.price,
    quantity: 1,
    color: selectedColor,
    size: selectedSize,
  },
});

  alert("Added To Cart");
};

const buyNow = () => {

  if (!selectedSize) {
    alert("Please Select Size");
    return;
  }

  navigate("/checkout");
};

 
if (!product.name) {
  return <h1>Loading...</h1>;
}

  const images = product.images || [];

 
  

  return (
    <>
      <HeaderTop />

      <div className="product-page">

        <div className="product-top">

          <div className="image-section">

            <img
              src={mainImage}
              className="main-img"
              alt={product.name}
            />

            <div className="thumbs">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`thumb-${i}`}
                  onClick={() => setMainImage(img)}
                  className={mainImage === img ? "active" : ""}
                />
              ))}
            </div>

          </div>

          <div className="info-section">

            <h1>{product.name}</h1>

            <p className="sub">
              Handcrafted luxury ethnic wear for weddings & festive occasions
            </p>

            <div className="rating">
              ★★★★★ <span>(124 reviews)</span>
            </div>

            <div className="price">
              ₹{product.price}
              <span> ₹{product.oldPrice}</span>
            </div>

            <div className="color-section">
              <h4>
                Color: <span>{selectedColor}</span>
              </h4>

              
              

               
               <div className="color-options">

  {product.colors?.map((color, index) => (
    
    <button
  key={index}
  className={
    selectedColor === color
      ? "color-btn active"
      : "color-btn"
  }
  onClick={() => setSelectedColor(color)}
>
      {color}
    </button>
  ))}

</div>
              </div>
            

           
          
          <select
  value={selectedSize}
  onChange={(e) =>
    setSelectedSize(e.target.value)
  }
>
  <option value="">
    Select Size
  </option>

  {product.sizes?.map((size, index) => (
    <option
      key={index}
      value={size}
    >
      {size}
    </option>
  ))}
</select>

            <div className="buttons">
              
              <button
  className="cart"
  onClick={addToCart}
>
  ADD TO CART
</button>

              
              <button
  className="buy"
  onClick={buyNow}
>
  BUY NOW
</button>
            </div>

          </div>

        </div>

        <div className="desc">
          <h2>Details</h2>
          <p>{product.description}</p>
        </div>

        <div className="similar">

          <h2>You may also like</h2>

          <div className="slider">
            
            {similarProducts.map((item) => (
              
              <div className="card" key={item.id}>
  <img
    src={item.images?.[0]}
    alt={item.name}
  />

  <p>{item.name}</p>

  <span>
    ₹{item.price}
  </span>
</div>
            ))}
          </div>

        </div>

      </div>

      
    </>
  );
}

export default ProductView;
