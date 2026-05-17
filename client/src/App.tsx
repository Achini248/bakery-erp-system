import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Inventory from "./pages/Inventory";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer"; // <-- 1. Footer එක Import කරලා තියෙන්නේ
import "./App.css";

// Proper Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-layout">
      <Sidebar />
      {/* Footer එක යටටම තල්ලු වෙන්න මෙතනට flex styles දැම්මා */}
      <div className="main-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>

        {/* ඔයාගෙ Pages ටික load වෙන්නේ මෙතන */}
        <div style={{ flex: 1 }}>
          {children}
        </div>

        {/* 2. Footer එක යටින්ම දැම්මා */}
        <Footer />

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Routes */}
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />

        {/* Catch all - redirect to dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;