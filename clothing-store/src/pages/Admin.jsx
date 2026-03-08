import { useState } from 'react';
import { useProducts } from '../context/StoreContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, X, Image, Package, DollarSign, ShoppingCart, TrendingUp } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { categories } from '../data/products';

export default function Admin() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { getOrderStats } = useOrders();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Sarees',
    image: '',
    sizes: '',
    colors: '',
    description: ''
  });

  if (!isAdmin) {
    navigate('/login');
    return null;
  }

  const stats = getOrderStats();

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category,
      image: formData.image || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400',
      sizes: formData.sizes.split(',').map(s => s.trim()),
      colors: formData.colors.split(',').map(c => c.trim()),
      description: formData.description
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }

    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category: 'Sarees',
      image: '',
      sizes: '',
      colors: '',
      description: ''
    });
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      image: product.image,
      sizes: product.sizes.join(', '),
      colors: product.colors.join(', '),
      description: product.description
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const categoryStats = categories.filter(c => c !== 'All').map(cat => ({
    name: cat,
    count: products.filter(p => p.category === cat).length
  }));

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
        <button 
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </button>
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="admin-stats">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#dbeafe', color: '#2563eb' }}>
                <Package size={24} />
              </div>
              <div>
                <h3>Total Orders</h3>
                <p>{stats.total}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#d1fae5', color: '#059669' }}>
                <DollarSign size={24} />
              </div>
              <div>
                <h3>Total Revenue</h3>
                <p>{formatPrice(stats.totalRevenue)}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
                <ShoppingCart size={24} />
              </div>
              <div>
                <h3>Pending Orders</h3>
                <p>{stats.pending}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#e0e7ff', color: '#4338ca' }}>
                <TrendingUp size={24} />
              </div>
              <div>
                <h3>Products</h3>
                <p>{products.length}</p>
              </div>
            </div>
          </div>

          <div className="admin-grid">
            <div className="admin-card">
              <h3>Category Distribution</h3>
              <div className="category-chart">
                {categoryStats.map(cat => (
                  <div key={cat.name} className="chart-item">
                    <span>{cat.name}</span>
                    <div className="chart-bar">
                      <div 
                        className="chart-fill" 
                        style={{ width: `${(cat.count / products.length) * 100}%` }}
                      />
                    </div>
                    <span>{cat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-card">
              <h3>Recent Orders</h3>
              <div className="recent-orders">
                {stats.total === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' }}>
                    No orders yet
                  </p>
                ) : (
                  <p style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary)', textAlign: 'center' }}>
                    {stats.total}
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'products' && (
        <>
          <div className="admin-actions">
            <button className="add-product-btn" onClick={() => setShowModal(true)}>
              <Plus size={20} /> Add Product
            </button>
          </div>

          <div className="products-table">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>
                      <img src={product.image} alt={product.name} className="product-thumb" />
                    </td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{formatPrice(product.price)}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => handleEdit(product)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(product.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'orders' && (
        <div className="admin-card">
          <h3>Order Management</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            View and manage customer orders
          </p>
          {stats.total === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
              No orders yet
            </p>
          ) : (
            <div className="order-stats-grid">
              <div className="order-stat">
                <span className="order-stat-value">{stats.total}</span>
                <span className="order-stat-label">Total Orders</span>
              </div>
              <div className="order-stat">
                <span className="order-stat-value">{stats.delivered}</span>
                <span className="order-stat-label">Delivered</span>
              </div>
              <div className="order-stat">
                <span className="order-stat-value">{stats.pending}</span>
                <span className="order-stat-label">Pending</span>
              </div>
              <div className="order-stat">
                <span className="order-stat-value">{formatPrice(stats.totalRevenue)}</span>
                <span className="order-stat-label">Revenue</span>
              </div>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="close-btn" onClick={() => { setShowModal(false); resetForm(); }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-group">
                <label>Product Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <div className="image-input">
                  <Image size={18} />
                  <input 
                    type="url" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="Enter image URL"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Sizes (comma separated)</label>
                  <input 
                    type="text" 
                    value={formData.sizes}
                    onChange={(e) => setFormData({...formData, sizes: e.target.value})}
                    placeholder="S, M, L, XL"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Colors (comma separated)</label>
                  <input 
                    type="text" 
                    value={formData.colors}
                    onChange={(e) => setFormData({...formData, colors: e.target.value})}
                    placeholder="Red, Blue, Green"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                />
              </div>

              <button type="submit" className="submit-btn">
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
