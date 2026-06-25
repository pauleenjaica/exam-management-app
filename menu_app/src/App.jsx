import React, { useState } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Wireless Headphones', price: 8499, quantity: 10, category: 'audio', description: 'Noise cancelling.', specification: 'Bluetooth 5.0', rating: 4.8, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
    { id: 2, name: 'Smart Watch', price: 4250, quantity: 3, category: 'wearables', description: 'Water resistant.', specification: 'OLED screen', rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
    { id: 3, name: 'Gaming Mouse', price: 2450, quantity: 8, category: 'peripherals', description: 'High precision.', specification: '16000 DPI', rating: 4.6, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600' }
  ]);

  const [formData, setFormData] = useState({ name: '', price: '', category: '', description: '', specification: '', rating: '', image: '', quantity: 0 });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filter, setFilter] = useState('all');

  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));
  
  const updateQuantity = (id, delta) => {
    setProducts(products.map(p => p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category || !formData.description || !formData.specification || !formData.rating || !formData.image || !formData.quantity) {
      return alert("Paki-fill up lahat ng fields!");
    }
    setProducts([...products, { ...formData, id: Date.now(), price: Number(formData.price), quantity: Number(formData.quantity) }]);
    setFormData({ name: '', price: '', category: '', description: '', specification: '', rating: '', image: '', quantity: 0 });
  };

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);
  const totalOverall = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  return (
    <div className="container">
      <h1>PRODUCT MANAGEMENT SYSTEM</h1>

      <form onSubmit={handleAddProduct} className="form-box">
        <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <input placeholder="Price" type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
        <input placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
        <input placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        <input placeholder="Specification" value={formData.specification} onChange={e => setFormData({...formData, specification: e.target.value})} />
        <input placeholder="Rating" type="number" value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} />
        <input placeholder="Image URL" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
        <input placeholder="Quantity" type="number" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
        <button type="submit">ADD NEW PRODUCT</button>
      </form>

      <div className="filters">
        {['all', 'audio', 'wearables', 'peripherals'].map(cat => <button key={cat} onClick={() => setFilter(cat)}>{cat.toUpperCase()}</button>)}
      </div>

      <div className="product-grid">
        {filteredProducts.map(p => (
          <div key={p.id} className={`card ${p.quantity < 5 ? 'low-stock' : ''}`}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>Subtotal: ₱{p.price * p.quantity}</p>
            {p.quantity < 5 && <p className="warning">LOW STOCK!</p>}
            
            <div className="cart-controls">
              <button onClick={() => updateQuantity(p.id, -1)}>-</button>
              <span>{p.quantity}</span>
              <button onClick={() => updateQuantity(p.id, 1)}>+</button>
            </div>
            
            <button onClick={() => setSelectedProduct(p)}>VIEW DETAILS</button>
            <button className="remove-btn" onClick={() => deleteProduct(p.id)}>REMOVE</button>
          </div>
        ))}
      </div>

      <h2>OVERALL TOTAL: ₱{totalOverall.toLocaleString()}</h2>

      {selectedProduct && (
        <div className="modal" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>
            <p><strong>Specification:</strong> {selectedProduct.specification}</p>
            <p><strong>Rating:</strong> {selectedProduct.rating} ★</p>
            <button onClick={() => setSelectedProduct(null)}>CLOSE</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;