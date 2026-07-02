import "./HeaderTop.css";

import { Menu, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";


function HeaderTop() {
const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showBagMenu, setShowBagMenu] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [userData, setUserData] = useState(null);
 


  useEffect(() => {
  const unsubscribeAuth = onAuthStateChanged(auth, (user) => {

    if (user) {

      setIsLoggedIn(true);

      const userRef = doc(db, "users", user.uid);

      const unsubscribeFirestore = onSnapshot(
        userRef,
        (docSnap) => {

          if (docSnap.exists()) {

            const data = docSnap.data();

            setUserData(data);

            const cart = data.cart || {};

            const total = Object.values(cart).reduce(
              (sum, item) => sum + (item.quantity || 0),
              0
            );

            setCartCount(total);
          }
        }
      );

      return unsubscribeFirestore;

    } else {

      setIsLoggedIn(false);
      setUserData(null);
      setCartCount(0);
    }
  });

  return () => unsubscribeAuth();
}, []);

  const navigate = useNavigate();

 
  const handleLogout = async () => {
  try {
    await signOut(auth);

    alert("Logged Out Successfully");

    navigate("/login");

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};

  return (
    <>
      <div className="announcement-bar">
        THE WINTER COUTURE DROP · PRIVATE VIEWING NOW OPEN
      </div>

      <header className="mobile-header">

        <button className="icon-btn">
          <Menu size={14} strokeWidth={2} />
        </button>

        <h1 className="brand-logo">VASTRAM</h1>

        <div className="header-actions">

          {/* BAG MENU */}
          
          <div className="bag-menu">

  <button
    className="icon-btn"
    onClick={() => setShowBagMenu(!showBagMenu)}
  >
    <ShoppingBag size={18} strokeWidth={2} />
  </button>

  {showBagMenu && (
    
    <div className="bag-dropdown">

  <Link
    to="/myorders"
    className="bag-item"
    onClick={() => setShowBagMenu(false)}
  >
    <div className="bag-left">

      <div className="order-icon">
        📦
      </div>

      <div className="order-text">
        <span>My Orders</span>
        <small>Track your purchases</small>
      </div>

    </div>

    <div className="item-arrow">›</div>

  </Link>

</div>
  )}

</div>

 <Link to="/cart" className="cart-link">
  <button className="icon-btn cart-btn">
    <ShoppingCart size={18} strokeWidth={2} />

    {cartCount > 0 && (
      <span className="cart-badge">
        {cartCount}
      </span>
    )}
  </button>
</Link>
 
          {/* USER MENU */}
          {isLoggedIn ? (
            <div className="user-menu">

              <button className="icon-btn">
                <User size={18} strokeWidth={2} />
              </button>

              <div className="user-dropdown">
                {userData && (
  <div className="user-name">
    {userData.name}
  </div>
)}
                <a href="#">My Profile</a>

                <Link to="/myorders">
                  My Orders
                </Link>

                <button
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>

            </div>
          ) : (
            <Link to="/login">
              <button className="login-btn">
                Login
              </button>
            </Link>
          )}

        </div>

      </header>
    </>
  );
}

export default HeaderTop;
