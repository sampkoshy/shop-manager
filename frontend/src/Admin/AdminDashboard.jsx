import React, { useState } from "react";
import "./admindas.css";
import Shop from "../components/Shop";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("shop-list");

  return (
    <>
    <div className="admin-main">
      <div className="admin-top">
        <h2>Welcome ADMIN</h2>
        <button>Logout</button>
      </div>

      {/* Slider/Tab buttons */}
      <div className="admin-sec">
        <h3
          className={activeTab === "shop-list" ? "active-tab" : ""}
          onClick={() => setActiveTab("shop-list")}
        > Shop List  </h3>
      
       
      <h3 className={activeTab === "add-shop" ? "active-tab" : ""}
          onClick={() => setActiveTab("add-shop")}
        >
          Add Shop
        </h3>
        <h3
          className={activeTab === "add-product" ? "active-tab" : ""}
          onClick={() => setActiveTab("add-product")}
        >
          Add Product
        </h3>
        <h3
          className={activeTab === "add-staff" ? "active-tab" : ""}
          onClick={() => setActiveTab("add-staff")}
        >
          Add Staff
        </h3>
      </div>

      {/* Tab content */}
      <div className="tab-content">
        {activeTab === "shop-list" && <Shop/>}
        {activeTab === "add-shop" && <p>Form to Add a Shop...</p>}
        {activeTab === "add-product" && <p>Form to Add a Product...</p>}
        {activeTab === "add-staff" && <p>Form to Add Staff...</p>}
      </div>
      </div>
    </>
  );
};

export default AdminDashboard;
