import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePages from "./pages/HomePages";
import ProductPages from "./pages/ProductPages";
import { useState } from "react";
import { useThemeStore } from "./store/useThemeStore";
import {Toaster} from "react-hot-toast"

function App() {

  const {theme}=useThemeStore()
  return (
    <div className="min-h-screen bg-base-200 transition-colors duration-300" data-theme={theme}>
      <Navbar  />
      <Routes>
        <Route path="/" element={<HomePages />} />
        <Route path="/product/:id" element={<ProductPages />} />
      </Routes>

      <Toaster />
    </div>
  );
}

export default App;
