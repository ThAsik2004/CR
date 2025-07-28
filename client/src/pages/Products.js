import React, { useEffect, useState } from 'react';
import './Products.css';
import axios from 'axios';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
      });
  }, []);

  const shirts = products.filter(p => p.category === 'shirt');
  const pants = products.filter(p => p.category === 'pants');
  const innerwears = products.filter(p => p.category === 'innerwear');

  return (
    <div className="products-container">

      {/* Shirts */}
      <h1 className="section-title">🧥 Shirts</h1>
      <div className="product-grid">
        {shirts.map((item) => (
          <div key={item._id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <a
              href={`https://wa.me/916379112645?text=${encodeURIComponent(`Hi, I want to buy ${item.name} for ₹${item.price}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="buy-btn"
            >
              🛒 Buy on WhatsApp
            </a>
          </div>
        ))}
      </div>

      {/* Pants */}
      <h1 className="section-title">👖 Pants</h1>
      <div className="product-grid">
        {pants.map((item) => (
          <div key={item._id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <a
              href={`https://wa.me/916379112645?text=${encodeURIComponent(`Hi, I want to buy ${item.name} for ₹${item.price}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="buy-btn"
            >
              🛒 Buy on WhatsApp
            </a>
          </div>
        ))}
      </div>

      {/* Innerwear */}
      <h1 className="section-title">🩲 Innerwear</h1>
      <div className="product-grid">
        {innerwears.map((item) => (
          <div key={item._id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <a
              href={`https://wa.me/916379112645?text=${encodeURIComponent(`Hi, I want to buy ${item.name} for ₹${item.price}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="buy-btn"
            >
              🛒 Buy on WhatsApp
            </a>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Products;
