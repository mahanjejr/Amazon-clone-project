import { Routes, Route, Link } from "react-router";
import "./App.css";
import HomePage from "./pages/homepage/HomePage";
import CheckoutPage from "./pages/checkout/CheckoutPage";
import OrdersPage from "./pages/orders/OrdersPage";
import TrackingPage from "./pages/tracking/TrackingPage";
import axios from "axios";
import GlobalContext from "./context/GlobalContext";

window.axios = axios;

function App() {
  return (
    <GlobalContext>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="tracking" element={<TrackingPage />} />
        <Route path="tracking/:orderId/:productId" element={<TrackingPage />} />
      </Routes>
    </GlobalContext>
  );
}

export default App;
