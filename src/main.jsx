import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App.jsx";
import About from "./pages/About.jsx";
import Mainlayout from "./components/layout/Mainlayout.jsx";
import Login from "./pages/auth/login.jsx";
import NotFound404 from "./components/layout/NotFound404.jsx";
import ProductDetailPage from "./pages/products/ProductDetailPage.jsx";
import Product from "./pages/Product.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Mainlayout />} errorElement={<NotFound404 />}>
          <Route path="/" element={<App />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/products" element={ <Product/>}></Route>
          <Route path="/products/:id" element={<ProductDetailPage />}></Route>
          <Route path="*" element={<NotFound404 />}></Route>
        </Route>
        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
