import { useRef, useState } from 'react';
import { useProducts } from '../context/StoreContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, X, Image, Package, DollarSign, ShoppingCart, TrendingUp, Upload } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { categories } from '../data/products';

export default function Admin() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    newArrivalShowcase,
    addShowcaseItem,
    updateShowcaseItem,
    deleteShowcaseItem,
    resetShowcaseFromProducts
  } = useProducts();
  const { getOrderStats } = useOrders();
  const { isAdmin } = useAuth();
  const { palette, updatePalette, resetPalette } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingShowcaseId, setEditingShowcaseId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Sarees',
    image: '',
    sizes: '',
    colors: '',
    description: ''
  });
  const [showcaseForm, setShowcaseForm] = useState({
    img: '',
    url: '',
    height: 360
  });
  const productFileInputRef = useRef(null);
  const showcaseFileInputRef = useRef(null);

  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleProductFile = async (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await fileToDataUrl(file);
    setFormData((prev) => ({ ...prev, image: dataUrl }));
  };

  const handleShowcaseFile = async (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await fileToDataUrl(file);
    setShowcaseForm((prev) => ({ ...prev, img: dataUrl }));
  };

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

  const handleShowcaseSubmit = (e) => {
    e.preventDefault();
    if (!showcaseForm.img.trim()) {
      return;
    }
    const payload = {
      img: showcaseForm.img,
      url: showcaseForm.url || '/products',
      height: Number(showcaseForm.height) || 360
    };

    if (editingShowcaseId) {
      updateShowcaseItem(editingShowcaseId, payload);
    } else {
      addShowcaseItem(payload);
    }

    setShowcaseForm({ img: '', url: '', height: 360 });
    setEditingShowcaseId(null);
  };

  const editShowcase = (item) => {
    setEditingShowcaseId(item.id);
    setShowcaseForm({
      img: item.img,
      url: item.url,
      height: item.height || 360
    });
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
        <button
          className={`tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
          onClick={() => setActiveTab('theme')}
        >
          Theme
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

          <div className="admin-card showcase-manager">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3>New Arrivals Showcase</h3>
              <button className="address-btn secondary" onClick={resetShowcaseFromProducts}>Auto Fill from Products</button>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Add custom image cards that appear on user home page in New Arrivals.
            </p>

            <form className="showcase-form" onSubmit={handleShowcaseSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Image URL / Upload</label>
                  <input
                    type="text"
                    value={showcaseForm.img}
                    onChange={(e) => setShowcaseForm((prev) => ({ ...prev, img: e.target.value }))}
                    placeholder="https://... or upload below"
                  />
                  <div
                    className="upload-dropzone"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files?.[0];
                      handleShowcaseFile(file);
                    }}
                    onClick={() => showcaseFileInputRef.current?.click()}
                  >
                    <Upload size={18} />
                    <span>Tap to upload or drag and drop image</span>
                    <small>Works on mobile and desktop</small>
                    <input
                      ref={showcaseFileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => handleShowcaseFile(e.target.files?.[0])}
                    />
                  </div>
                  {showcaseForm.img && (
                    <img className="upload-preview" src={showcaseForm.img} alt="Showcase preview" />
                  )}
                </div>
                <div className="form-group">
                  <label>Link URL</label>
                  <input
                    type="text"
                    value={showcaseForm.url}
                    onChange={(e) => setShowcaseForm((prev) => ({ ...prev, url: e.target.value }))}
                    placeholder="/products/1 or https://..."
                  />
                </div>
                <div className="form-group">
                  <label>Image Height</label>
                  <input
                    type="number"
                    min="220"
                    max="700"
                    value={showcaseForm.height}
                    onChange={(e) => setShowcaseForm((prev) => ({ ...prev, height: e.target.value }))}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="add-product-btn">
                  {editingShowcaseId ? 'Update Showcase Card' : 'Add Showcase Card'}
                </button>
                {editingShowcaseId && (
                  <button
                    type="button"
                    className="address-btn secondary"
                    onClick={() => {
                      setEditingShowcaseId(null);
                      setShowcaseForm({ img: '', url: '', height: 360 });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="showcase-grid">
              {newArrivalShowcase.map((item) => (
                <div className="showcase-item" key={item.id}>
                  <img src={item.img} alt="Showcase" />
                  <div className="showcase-meta">
                    <p>{item.url}</p>
                    <small>Height: {item.height}</small>
                  </div>
                  <div className="action-buttons">
                    <button className="edit-btn" onClick={() => editShowcase(item)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="delete-btn" onClick={() => deleteShowcaseItem(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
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

      {activeTab === 'theme' && (
        <div className="admin-card">
          <h3>Customize Color Palette</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            These colors apply instantly across the storefront.
          </p>
          <div className="palette-grid">
            <label className="palette-input">
              <span>Primary</span>
              <input
                type="color"
                value={palette.primary}
                onChange={(e) => updatePalette({ primary: e.target.value })}
              />
            </label>
            <label className="palette-input">
              <span>Primary Dark</span>
              <input
                type="color"
                value={palette.primaryDark}
                onChange={(e) => updatePalette({ primaryDark: e.target.value })}
              />
            </label>
            <label className="palette-input">
              <span>Accent</span>
              <input
                type="color"
                value={palette.accent}
                onChange={(e) => updatePalette({ accent: e.target.value })}
              />
            </label>
            <label className="palette-input">
              <span>Primary Light</span>
              <input
                type="color"
                value={palette.primaryLight}
                onChange={(e) => updatePalette({ primaryLight: e.target.value })}
              />
            </label>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '18px' }}>
            <button className="shop-btn" onClick={() => resetPalette()}>Reset Default</button>
          </div>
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
                <label>Image URL / Upload</label>
                <div className="image-input">
                  <Image size={18} />
                  <input 
                    type="text" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="Enter image URL or upload below"
                  />
                </div>
                <div
                  className="upload-dropzone"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    handleProductFile(file);
                  }}
                  onClick={() => productFileInputRef.current?.click()}
                >
                  <Upload size={18} />
                  <span>Tap to upload or drag and drop image</span>
                  <small>JPG, PNG, WEBP</small>
                  <input
                    ref={productFileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => handleProductFile(e.target.files?.[0])}
                  />
                </div>
                {formData.image && <img className="upload-preview" src={formData.image} alt="Product preview" />}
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
