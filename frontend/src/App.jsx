import React, { useState, useEffect } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [aiData, setAiData] = useState({ user: 'Alex', recommendations: [] });
  // This state tracks which user profile is selected
  const [currentUser, setCurrentUser] = useState('alex');

  // Fetch all products and AI recommendations whenever the currentUser changes
  useEffect(() => {
    // 1. Fetch general marketplace items
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error fetching products:", err));

    // 2. Fetch AI recommendations for the specific active user
    fetch(`http://localhost:5000/api/recommendations?user=${currentUser}`)
      .then(res => res.json())
      .then(data => setAiData(data))
      .catch(err => console.error("Error fetching AI data:", err));
  }, [currentUser]); // <-- The [currentUser] tells React: "Re-run this code whenever the dropdown changes!"

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      
      {/* Header & Profile Switcher */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '20px', marginBottom: '20px' }}>
        <h1 style={{ color: '#333', margin: 0 }}>🛒 Smart AI Marketplace</h1>
        
        <div style={{ backgroundColor: '#fff', padding: '10px 15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', border: '1px solid #ddd' }}>
          <label htmlFor="user-select" style={{ marginRight: '10px', fontWeight: 'bold', color: '#555' }}>👤 Simulation Profile: </label>
          <select 
            id="user-select"
            value={currentUser} 
            onChange={(e) => setCurrentUser(e.target.value)}
            style={{ padding: '6px 12px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px', cursor: 'pointer', outline: 'none' }}
          >
            <option value="alex">Alex (Fitness Fanatic)</option>
            <option value="sarah">Sarah (Tech & Gaming)</option>
            <option value="emma">Emma (Bookworm)</option>
          </select>
        </div>
      </header>

      {/* Dynamic AI Banner */}
      <div style={{ backgroundColor: '#6200ea', color: 'white', padding: '20px', borderRadius: '12px', marginBottom: '30px', boxShadow: '0 4px 10px rgba(98,0,234,0.3)' }}>
        <h2 style={{ margin: '0 0 10px 0' }}>✨ AI Picks Just For {aiData.user}</h2>
        <p style={{ opacity: 0.9, marginBottom: '15px' }}>Based on your interest in: {currentUser === 'alex' ? 'Fitness' : currentUser === 'sarah' ? 'Tech/Gaming' : 'Books'}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {aiData.recommendations.map(item => (
            <div key={item.id} style={{ backgroundColor: 'rgba(255,255,255,0.15)', padding: '15px', borderRadius: '8px', backdropFilter: 'blur(5px)' }}>
              <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
              <p style={{ margin: 0, fontWeight: 'bold' }}>${item.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Marketplace Catalog */}
      <div>
        <h3 style={{ color: '#444', marginBottom: '15px' }}>All Available Items</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {products.map(product => (
            <div key={product.id} style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
              <span style={{ fontSize: '12px', backgroundColor: '#eee', padding: '3px 8px', borderRadius: '12px', color: '#666', fontWeight: 'bold' }}>{product.category}</span>
              <h4 style={{ margin: '10px 0 5px 0', color: '#333' }}>{product.name}</h4>
              <p style={{ margin: '0 0 15px 0', color: '#888', fontSize: '14px' }}>Tags: {product.tags.join(', ')}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#333' }}>${product.price}</span>
                <button style={{ backgroundColor: '#007bff', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;