import { Link } from "react-router-dom";
import "./Signup.css";
import Header from "../components/Headertop";
import Footer from "../components/footer";
import { useState } from "react";
import { auth, db } from "../firebase";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";



function Signup() {
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");


const handleSignup = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {

    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      email,
      phone,
      createdAt: new Date(),
    });

    alert("Account Created Successfully");

    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};


  return (
    <div className="page">
      <Header />

      <section className="signup-page">

        {/* Left Side */}
        <div className="signup-left">
          <div className="left-content">
            <h4>TIMELESS INDIAN LUXURY</h4>

            <h1>VASTRAM</h1>

            <p>
              Discover handcrafted sarees, bridal couture,
              lehengas and timeless elegance crafted for the
              modern Indian woman.
            </p>

            <div className="features">
              <span>✓ Handcrafted Collections</span>
              <span>✓ Bridal Couture</span>
              <span>✓ Luxury Ethnic Wear</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="signup-right">
          <div className="signup-card">

            <h1>VASTRAM</h1>

            <p className="signup-subtitle">
              Create Your Account
            </p>

            <form onSubmit={handleSignup}>
             <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
              <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
            <input
  type="tel"
  placeholder="Phone Number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
              <input
  type="password"
  placeholder="Create Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
              <input
  type="password"
  placeholder="Confirm Password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
/>

              <button type="submit">
                Create Account
              </button>
            </form>

            <p className="login-text">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>
        </div>

      </section>

      <Footer />
    </div>
  );
}

export default Signup;
