import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PrintingService from "./pages/PrintingService";
import Order from "./pages/Order";
import Products from "./pages/Products";
import AboutContact from "./pages/AboutContact";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/printing" replace />} />
          <Route path="/printing" element={<PrintingService />} />
          <Route path="/order" element={<Order />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<AboutContact />} />
          <Route path="*" element={<Navigate to="/printing" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
