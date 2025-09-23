import { Routes, Route, Link } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkout" element={<div>Heloo this is chekout page</div>} />
    </Routes>
  );
}

export default App;
