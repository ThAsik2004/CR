import React, { useState } from 'react';
import axios from 'axios';
import './AddProduct.css';
import { useNavigate } from 'react-router-dom';

function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !image || !category) {
      setMessage('❌ All fields are required!');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/products', {
        name,
        price,
        image,
        category,
      });
      setMessage('✅ Product added successfully!');
      setTimeout(() => navigate('/admin/dashboard'), 1000);
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to add product');
    }
  };

  return (
    <div className="add-product-container">
      <h2>➕ Add New Product</h2>
      {message && <p className="status-msg">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Price (e.g. ₹799)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (https://...)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">-- Select Category --</option>
          <option value="shirt">Shirt</option>
          <option value="pants">Pants</option>
          <option value="innerwear">Innerwear</option>
        </select>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
