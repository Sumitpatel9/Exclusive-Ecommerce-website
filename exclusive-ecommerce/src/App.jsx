import react from "react";
import TopBar from "./components/common/TopBar";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import RegisterPage from "./pages/RegisterPage";
import Home from "./pages/Home";
import { Link, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetailPage from "./pages/ProductDetailPage";
import Wishlist from "./pages/Wishlist";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <TopBar />
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<ProductDetailPage />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route
            path="*"
            element={
              <>
              <h1 className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-center h-[500px] text-8xl font-bold">
                404 Not Found
              </h1>
              <Link to="/" className="text-red-500 hover:underline flex justify-center items-center text-2xl font-semibold">
                Go back home
              </Link>
              </>
            }
          />
        </Routes>

        <Footer />
      </div>
    </>
  );
}

export default App;
