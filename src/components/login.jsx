import { Link } from "react-router-dom";
import "./Login.css";
import Header from "../components/Headertop";
import Footer from "../components/footer";
import { useState} from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

import {
  signInWithEmailAndPassword
} from "firebase/auth";

function Login() {
const navigate = useNavigate();

const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const handleLogin = async (e) => {

  e.preventDefault();

  try{

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    alert("Login Success");

    navigate("/");

  }catch(error){

    alert(error.message);

  }
};

  return (
    <div className="page">
      <Header/>
      
    <section className="login-page">
      
      <div className="login-card">

        <h1>VASTRAM</h1>
        <p className="login-subtitle">
          Welcome Back
        </p>

        <form onSubmit={handleLogin}>
          
          <input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>
         
         

          <button type="submit">
            Login
          </button>
        </form>

        <a href="#" className="forgot-link">
          Forgot Password?
        </a>

        
        
        <p className="signup-text">
  New Here? <Link to="/signup">Create Account</Link>
</p>

      </div>
    </section>
    <Footer/>
    </div>
  );
}

export default Login;
