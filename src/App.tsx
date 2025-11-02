import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import InvoiceSubmission from "./pages/InvoiceSubmission";
import InvoiceManagement from "./pages/InvoiceManagement";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ marginRight: 10 }}>Login</Link>
        <Link to="/invoice" style={{ marginRight: 10 }}>Invoice Submission</Link>
        <Link to="/invoice-management">Invoice Management</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/invoice" element={<InvoiceSubmission />} />
        <Route path="/invoice-management" element={<InvoiceManagement />} />
      </Routes>
    </BrowserRouter>
  );
}
