import React, { useContext } from "react";
import "./Header.css";
import { NavLink } from "react-router";
import mahanje from "../images/my logo wht.png";
import { LoadCart } from "../context/LoadCart";

const Header = () => {
  const { cart, search, setSearch } = useContext(LoadCart);

  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src={mahanje} />
          {/* <img className="mobile-logo" src={mahanje}/> */}
        </NavLink>
      </div>

      <div className="middle-section">
        <input
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search"
        />

        <button className="search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
};

export default Header;
