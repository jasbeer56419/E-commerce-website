import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Headertop";
import HeroSection from "./components/Herosection";
import CategorySection from "./components/Categorysection";
import TrendingSection from "./components/trending";
import Instagram from "./components/instagram";
import Reviews from "./components/reviews";
import About from "./components/about";
import Blog from "./components/blog";
import Footer from "./components/footer";
import FloatingSocial from "./components/floatingsocial";

import Login from "./components/login";
import Signup from "./components/signup";
import CategoryPage from "./components/CategoryPage";
import CartPage from "./components/cartpage";

import CheckoutPage from "./components/checkoutpage";
import ProductView from "./components/viewpage";
import MyOrders from "./components/myorders";
import AdminCategory from "./components/AdminCategory";
import AdminProduct from "./components/Adminproduct";
import AdminProductView from "./components/AdminProductView";
import AdminOrderStatus from "./components/Adminorderstatus";

function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />
      <CategorySection />
      <TrendingSection />
      <Instagram />
      <Reviews />
      <About />
      <Blog />
      <Footer />
      <FloatingSocial />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
    path="/category/sarees"
    element={
      <>
      <Header/>
    <CategoryPage title="Sarees" />
      <Footer/>
      <FloatingSocial/>
    </>
    }
  />

  <Route
    path="/category/lehengas"
    element={
      <>
      <Header/>
    <CategoryPage title="Lehengas" />
      <Footer/>
      <FloatingSocial/>
    </>
    }
  />

  <Route
    path="/category/suits"
    element={
      <>
      <Header/>
    <CategoryPage title="Suits" />
    <Footer/>
    <FloatingSocial/>
    </>
  }
  />

  
  <Route
  path="/category/bridal"
  element={
    <>
      <Header />
      <CategoryPage title="Bridal" />
      <Footer />
      <FloatingSocial />
    </>
  }
/>

<Route
  path="/cart"
  element={
    <>
      <CartPage />
      <FloatingSocial />
    </>
  }
/>
<Route
  path="/checkout"
  element={<CheckoutPage />}
/>

<Route
  path="/product/:id"
  element={
    <>
      <Header />
      <ProductView />
      <Footer />
    </>
  }
/>


<Route path="/myorders" element={<MyOrders />} />

<Route
    path="/admin/category"
    element={<AdminCategory />}
  />

  <Route
  path="/admin/product"
  element={<AdminProduct/>}
  />

  <Route
  path="/admin-products"
  element={
  <>
  <Header/>
  <AdminProductView />
  <Footer/>
  </>
  }
/>


{/* <Route
  path="/admin/orders"
  element={<AdminOrderStatus />}
/> */}



      </Routes>
    </BrowserRouter>
  );
}

export default App;