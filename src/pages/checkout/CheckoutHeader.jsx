import React from "react";
import { Link } from "react-router";
import mahanje from "../../images/my logo.png";

const CheckoutHeader = ({ paymentSummary }) => {
  return (
    <div className="checkout-header">
      <div className="header-content">
        <div className="checkout-header-left-section">
          <Link to="/">
            <img className="logo" src={mahanje} />
            <img className="mobile-logo" src={mahanje} />
          </Link>
        </div>

        {paymentSummary && (
          <div className="checkout-header-middle-section">
            Checkout (
            <Link className="return-to-home-link" to="/">
              {paymentSummary.totalItems} items
            </Link>
            )
          </div>
        )}

        <div className="checkout-header-right-section">
          <img src="images/icons/checkout-lock-icon.png" />
        </div>
      </div>
    </div>
  );
};

export default CheckoutHeader;
