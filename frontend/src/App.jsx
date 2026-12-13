
import Chatbot from "./components/Chatbot";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import VendorProfile from "./pages/VendorProfile";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import VerifyEmail from "./pages/VerifyEmail";
import Pricing from "./pages/Pricing";
import Marketplace from "./pages/Marketplace";
import MaterialDetails from "./pages/MaterialDetails";
import AddMaterial from "./pages/AddMaterial";
import Payment from "./pages/Payment";
import NotFound from "./pages/NotFound";

import IndividualDashboard from "./dashboards/IndividualDashboard";
import VendorDashboard from "./dashboards/VendorDashboard";

import "./App.css";

function AppLayout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/materials/:id" element={<MaterialDetails />} />
        <Route path="/vendor/:vendorId" element={<VendorProfile />} />
        <Route path="/add-material" element={<AddMaterial />} />
        <Route path="/payment" element={<Payment />} />

        <Route
          path="/individual-dashboard"
          element={<IndividualDashboard />}
        />

        <Route
          path="/vendor-dashboard"
          element={<VendorDashboard />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

            <Footer />

      <Chatbot />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
