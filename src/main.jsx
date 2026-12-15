import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import Home from "./pages/Home";
import ServiceDetails from "./pages/ServiceDetails";
import AddReport from "./pages/AddReport";
import OfflineBanner from "./components/OfflineBanner";
import "./index.css";

registerSW({ immediate: true });

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <OfflineBanner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
        <Route path="/service/:id/add-report" element={<AddReport />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
