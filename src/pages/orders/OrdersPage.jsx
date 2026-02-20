import React, { Fragment, useContext, useEffect, useState } from "react";
import "./OrdersPage.css";
import Header from "../../components/Header";
import axios from "axios";
import OrdersDetails from "./OrdersDetails";
import OrdersHeader from "./OrdersHeader";
import { LoadCart } from "../../context/LoadCart";

const OrdersPage = () => {
  const { cart } = useContext(LoadCart);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrdersData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    fetchOrdersData();
  }, []);

  return (
    <>
      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                <OrdersHeader order={order} />

                <OrdersDetails order={order} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default OrdersPage;
