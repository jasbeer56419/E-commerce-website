import "./CategorySection.css";
import { Link } from "react-router-dom";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

function CategorySection() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {

  const fetchCategories = async () => {

    const q = query(
      collection(db, "categories"),
      orderBy("position", "asc")
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setCategories(data);
  };

  fetchCategories();

}, []);
  


  return (
    <section className="category-section">
      <h2>Shop By Category</h2>

      <div className="category-grid">
  {categories.map((item) => (

    <Link
      to={`/category/${item.slug}`}
      className="category-card"
      key={item.id}
      onClick={() => window.scrollTo(0, 0)}
    >

      <img
        src={item.image}
        alt={item.name}
      />

      <div className="category-title">
        <h3>{item.name}</h3>
        <span>Exclusive Collection</span>
      </div>

    </Link>

  ))}
</div>
      
    </section>
  );
}

export default CategorySection;
