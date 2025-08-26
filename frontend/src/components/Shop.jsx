import React, { useState } from 'react';
import './shop.css';
import Headbar from './Headbar';

const Shop = () => {
  const [showForm, setShowForm] = useState(false);
  const [shops, setShops] = useState([]); // ✅ multiple shops
  const [searchTerm, setSearchTerm] = useState(""); // ✅ search text

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    ownername: ""
  });

  // ✅ Handle input changes
  const handleData = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ Add new shop
  const handleAddShop = () => {
    if (!formData.name || !formData.ownername || !formData.location) {
      alert("Please fill all fields");
      return;
    }

    const newShop = {
      id: shops.length + 1,
      ...formData
    };

    setShops(prev => [...prev, newShop]);
    setFormData({ name: '', ownername: '', location: '' });
    setShowForm(false);
  };

  // ✅ Filter shops dynamically
  const filteredShops = shops.filter(shop =>
    shop.ownername.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shop.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
    <Headbar/>
    <div className='shop-main'>
      {/* 🔎 Search + Add Shop */}
      <div className='shop-search'>
        <input
          type='text'
          placeholder='Enter the shop name'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // ✅ live search
        />
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close" : "+ Add Shop"}
        </button>
      </div>

      {/* 📝 Add Shop Form */}
      {showForm && (
        <div className='shop-add'>
          <label>Shop Name</label>
          <input
            type="text"
            name='name'
            value={formData.name}
            onChange={handleData}
          />

          <label>Shop Owner Name</label>
          <input
            type="text"
            name='ownername'
            value={formData.ownername}
            onChange={handleData}
          />

          <label>Location</label>
          <input
            type="text"
            name='location'
            value={formData.location}
            onChange={handleData}
          />

          <div>
            <button onClick={handleAddShop}>ADD</button>
          </div>
        </div>
      )}

      {/* 🏪 Shop List */}
      <div className="shop-list">
        {filteredShops.length > 0 ? (
          filteredShops.map((shop) => (
            <div key={shop.id} className='shop-card'>
              <p className='shop-id'>#{shop.id}</p>
              <h3 className='shop-name'>Shop Name: {shop.name}</h3>
              <h4>Owner: {shop.ownername}</h4>
              <p className='shop-location'>Location: {shop.location}</p>
            </div>
          ))
        ) : (
          <p className="no-results">No shops found</p>
        )}
      </div>
    </div>
    </>
  );
};

export default Shop;
