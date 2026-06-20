"use client";

import React, { useState, useEffect } from 'react';

export default function SellerDashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Image upload tab selection
  const [imageSource, setImageSource] = useState('upload'); // 'upload' or 'url'
  const [uploadLoading, setUploadLoading] = useState(false);

  // Custom Alert State
  const [customAlert, setCustomAlert] = useState({ isOpen: false, message: '', title: '' });
  const [alertQueue, setAlertQueue] = useState([]);

  const showAlert = (message, title = 'Perhatian') => {
    setAlertQueue(prev => [...prev, { message, title }]);
  };

  useEffect(() => {
    if (!customAlert.isOpen && alertQueue.length > 0) {
      const nextAlert = alertQueue[0];
      setCustomAlert({
        isOpen: true,
        message: nextAlert.message,
        title: nextAlert.title
      });
      setAlertQueue(prev => prev.slice(1));
    }
  }, [alertQueue, customAlert.isOpen]);

  const closeAlert = () => {
    setCustomAlert(prev => ({ ...prev, isOpen: false }));
  };

  // Icon selector based on title/message keywords
  const getAlertIcon = () => {
    const titleLower = (customAlert.title || '').toLowerCase();
    const msgLower = (customAlert.message || '').toLowerCase();
    if (titleLower.includes('sukses') || titleLower.includes('berhasil') || msgLower.includes('berhasil') || msgLower.includes('sukses')) {
      return <i className="fa-solid fa-circle-check" style={{ color: 'var(--green)' }}></i>;
    }
    if (titleLower.includes('gagal') || titleLower.includes('error') || msgLower.includes('gagal') || msgLower.includes('error') || msgLower.includes('salah')) {
      return <i className="fa-solid fa-circle-xmark" style={{ color: '#ff3b30' }}></i>;
    }
    return <i className="fa-solid fa-circle-info" style={{ color: 'var(--green)' }}></i>;
  };

  // Keyboard and body class listener for CustomAlertModal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeAlert();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (customAlert.isOpen) {
      document.documentElement.classList.add('popup-open');
    } else {
      document.documentElement.classList.remove('popup-open');
    }
  }, [customAlert.isOpen]);

  // Image optimization with canvas
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadLoading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600;
        const MAX_HEIGHT = 600;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Export compressed as JPEG with 70% quality
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setProductForm(prev => ({ ...prev, image: dataUrl }));
        setUploadLoading(false);
      };
      img.onerror = () => {
        showAlert('Gagal memuat gambar.', 'Error');
        setUploadLoading(false);
      };
      img.src = event.target.result;
    };
    reader.onerror = () => {
      showAlert('Gagal membaca file.', 'Error');
      setUploadLoading(false);
    };
    reader.readAsDataURL(file);
  };

  // Form State
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    oldPrice: '',
    category: 'fruit',
    image: '',
    description: ''
  });
  const [editingProductId, setEditingProductId] = useState(null);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (res.ok && data.user && data.user.role === 'seller') {
        setUser(data.user);
        await fetchProducts(data.user.id);
        await fetchOrders();
      } else {
        window.location.href = '/';
      }
    } catch (_) {
      window.location.href = '/';
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async (sellerId) => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        // filter them to show only products owned by this seller
        const sellerProducts = data.filter(p => String(p.seller_id) === String(sellerId));
        setProducts(sellerProducts);
      }
    } catch (_) {}
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data || []);
      }
    } catch (_) {}
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (_) {
      showAlert('Logout gagal.', 'Logout Gagal');
    }
  };

  const handleProductFormSubmit = async (e) => {
    e.preventDefault();
    const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
    const method = editingProductId ? 'PATCH' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: productForm.name.trim(),
          price: Number(productForm.price),
          oldPrice: productForm.oldPrice ? Number(productForm.oldPrice) : null,
          category: productForm.category,
          image: productForm.image.trim(),
          description: productForm.description.trim()
        })
      });
      const data = await res.json();
      if (res.ok) {
        showAlert(editingProductId ? 'Produk berhasil diupdate' : 'Produk berhasil ditambahkan', 'Produk Disimpan');
        setProductForm({ name: '', price: '', oldPrice: '', category: 'fruit', image: '', description: '' });
        setEditingProductId(null);
        fetchProducts(user.id);
      } else {
        showAlert(data.message || 'Gagal menyimpan produk', 'Simpan Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menyimpan produk.', 'Koneksi Error');
    }
  };

  const handleEditProductClick = (product) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice || '',
      category: product.category,
      image: product.image,
      description: product.description || ''
    });
  };

  const handleDeleteProductClick = async (productId) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showAlert('Produk berhasil dihapus', 'Produk Dihapus');
        fetchProducts(user.id);
      } else {
        const data = await res.json();
        showAlert(data.message || 'Gagal menghapus produk', 'Hapus Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menghapus produk.', 'Koneksi Error');
    }
  };

  const formatIDR = (val) => {
    return `Rp. ${Number(val || 0).toLocaleString('id-ID')}`;
  };

  // Calculate statistics
  const activeProductsCount = products.length;
  // Calculate total sales from orders containing products owned by this seller
  let totalSalesValue = 0;
  orders.forEach(order => {
    order.items.forEach(item => {
      const isSellerItem = products.some(p => p.name.toLowerCase() === item.product_name.toLowerCase());
      if (isSellerItem) {
        totalSalesValue += item.qty * item.price;
      }
    });
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#f4f7f6' }}>
        <p style={{ fontFamily: 'sans-serif', color: '#666' }}>Loading Seller Dashboard...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        
        {/* HEADER */}
        <header className="dashboard-header">
          <div className="dashboard-title-area">
            <h1>Seller Dashboard</h1>
            <p>Kelola katalog buah dan sayuran segar Anda</p>
          </div>
          <div className="dashboard-user-nav">
            <span className="user-badge">
              <i className="fa-solid fa-user-tie"></i> {user.name} ({user.email})
            </span>
            <button className="logout-btn-header" onClick={handleLogout}>
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </button>
          </div>
        </header>

        {/* STATS CARDS */}
        <div className="stats-grid">
          <div className="stats-card">
            <div className="stats-icon green">
              <i className="fa-solid fa-box"></i>
            </div>
            <div className="stats-info">
              <h3>{activeProductsCount}</h3>
              <p>Produk Aktif</p>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon blue">
              <i className="fa-solid fa-receipt"></i>
            </div>
            <div className="stats-info">
              <h3>{orders.length}</h3>
              <p>Total Pesanan</p>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon orange">
              <i className="fa-solid fa-money-bill-wave"></i>
            </div>
            <div className="stats-info">
              <h3>{formatIDR(totalSalesValue)}</h3>
              <p>Total Penjualan</p>
            </div>
          </div>
        </div>

        {/* WORKSPACE */}
        <div className="dashboard-panel-grid seller-layout">
          
          {/* Add / Edit Form Panel */}
          <div className="dashboard-form-panel">
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '15px', color: '#1b5e35' }}>
              {editingProductId ? 'Edit Produk' : 'Tambah Produk Baru'}
            </h3>
            
            <form onSubmit={handleProductFormSubmit} className="dashboard-form">
              <div>
                <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Nama Produk</label>
                <input 
                  type="text" 
                  className="dashboard-input" 
                  placeholder="Contoh: Apel Malang 1kg" 
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Kategori</label>
                <select 
                  className="dashboard-input"
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                >
                  <option value="fruit">Buah Segar (Fruit)</option>
                  <option value="vegetable">Sayur Segar (Vegetable)</option>
                  <option value="meat-fish">Daging & Ikan (Meat & Fish)</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Harga Jual (Rp)</label>
                <input 
                  type="number" 
                  className="dashboard-input" 
                  placeholder="Contoh: 15000" 
                  required
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Harga Coret / Asli (Opsional)</label>
                <input 
                  type="number" 
                  className="dashboard-input" 
                  placeholder="Contoh: 20000" 
                  value={productForm.oldPrice}
                  onChange={(e) => setProductForm({ ...productForm, oldPrice: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '6px' }}>Gambar Produk</label>
                
                {/* Toggle Group */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                  <button 
                    type="button" 
                    onClick={() => setImageSource('upload')}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      fontSize: '12px',
                      borderRadius: '8px',
                      border: '1px solid ' + (imageSource === 'upload' ? 'var(--green)' : '#ddd'),
                      background: imageSource === 'upload' ? 'rgba(47, 122, 66, 0.08)' : '#fff',
                      color: imageSource === 'upload' ? 'var(--green)' : '#666',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <i className="fa-solid fa-cloud-arrow-up" style={{ marginRight: '6px' }}></i> Upload File
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setImageSource('url')}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      fontSize: '12px',
                      borderRadius: '8px',
                      border: '1px solid ' + (imageSource === 'url' ? 'var(--green)' : '#ddd'),
                      background: imageSource === 'url' ? 'rgba(47, 122, 66, 0.08)' : '#fff',
                      color: imageSource === 'url' ? 'var(--green)' : '#666',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <i className="fa-solid fa-link" style={{ marginRight: '6px' }}></i> Paste Link URL
                  </button>
                </div>

                {imageSource === 'upload' ? (
                  <div style={{ 
                    border: '2px dashed #ddd', 
                    borderRadius: '12px', 
                    padding: '20px', 
                    textAlign: 'center', 
                    background: '#fcfcfc',
                    cursor: 'pointer',
                    position: 'relative'
                  }}>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        opacity: 0,
                        cursor: 'pointer'
                      }}
                    />
                    <div style={{ pointerEvents: 'none' }}>
                      <i className="fa-regular fa-image" style={{ fontSize: '32px', color: '#aaa', marginBottom: '8px' }}></i>
                      <p style={{ fontSize: '13px', color: '#555', fontWeight: 500 }}>
                        {uploadLoading ? 'Memproses gambar...' : 'Klik atau Drag & Drop Gambar'}
                      </p>
                      <p style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>PNG, JPG, JPEG (Maks. 600px)</p>
                    </div>
                  </div>
                ) : (
                  <input 
                    type="url" 
                    className="dashboard-input" 
                    placeholder="https://contoh.com/gambar.jpg" 
                    required={imageSource === 'url' && !productForm.image}
                    value={productForm.image.startsWith('data:') ? '' : productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  />
                )}

                {/* Image Preview */}
                {productForm.image && (
                  <div style={{ marginTop: '12px', textAlign: 'center', background: '#f4f4f4', padding: '10px', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                    <p style={{ fontSize: '11px', color: '#666', marginBottom: '6px', fontWeight: 600 }}>Preview Gambar:</p>
                    <img 
                      src={productForm.image} 
                      alt="Preview" 
                      style={{ 
                        maxWidth: '100%', 
                        maxHeight: '150px', 
                        borderRadius: '8px', 
                        objectFit: 'contain',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                      }} 
                    />
                    <button 
                      type="button"
                      onClick={() => setProductForm(prev => ({ ...prev, image: '' }))}
                      style={{
                        display: 'block',
                        margin: '8px auto 0',
                        background: 'none',
                        border: 'none',
                        color: '#ff3b30',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Hapus Gambar
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Deskripsi Produk</label>
                <textarea 
                  className="dashboard-textarea" 
                  placeholder="Jelaskan kesegaran dan detail produk Anda..." 
                  required
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                />
              </div>

              <div className="dashboard-btn-group">
                <button type="submit" className="dashboard-btn primary" style={{ flex: 1 }}>
                  {editingProductId ? 'Update Produk' : 'Simpan Produk'}
                </button>
                {editingProductId && (
                  <button 
                    type="button" 
                    className="dashboard-btn secondary"
                    onClick={() => {
                      setEditingProductId(null);
                      setProductForm({ name: '', price: '', oldPrice: '', category: 'fruit', image: '', description: '' });
                    }}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Manage Catalog and Orders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Products Table Panel */}
            <div className="dashboard-list-panel">
              <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '15px', color: '#1b5e35' }}>Katalog Produk Saya</h3>
              
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Gambar</th>
                    <th>Nama Produk</th>
                    <th>Kategori</th>
                    <th>Harga</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
                        Anda belum menambahkan produk apa pun. Silakan gunakan form di samping.
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <img className="dashboard-thumb" src={product.image} alt={product.name} />
                        </td>
                        <td><strong>{product.name}</strong></td>
                        <td>
                          <span className="badge-role buyer">
                            {product.category === 'fruit' ? 'Buah' : product.category === 'vegetable' ? 'Sayur' : 'Daging/Ikan'}
                          </span>
                        </td>
                        <td>
                          <div>{formatIDR(product.price)}</div>
                          {product.oldPrice && <del style={{ fontSize: '12px', color: '#999' }}>{formatIDR(product.oldPrice)}</del>}
                        </td>
                        <td className="dashboard-actions-td">
                          <button 
                            type="button"
                            className="dashboard-action-btn edit" 
                            onClick={() => handleEditProductClick(product)}
                            title="Edit Produk"
                          >
                            <i className="fa-solid fa-pencil"></i>
                          </button>
                          <button 
                            type="button"
                            className="dashboard-action-btn delete" 
                            onClick={() => handleDeleteProductClick(product.id)}
                            title="Hapus Produk"
                          >
                            <i className="fa-solid fa-trash-can"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Orders Panel */}
            <div className="dashboard-list-panel">
              <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '15px', color: '#1b5e35' }}>Pesanan Masuk</h3>
              
              <div className="order-list">
                {orders.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '30px 10px', color: '#888' }}>
                    <i className="fa-solid fa-receipt" style={{ fontSize: '32px', marginBottom: '8px', color: '#ccc' }}></i>
                    <div>Belum ada pesanan untuk produk Anda.</div>
                  </div>
                ) : (
                  [...orders].reverse().map((order) => {
                    // filter order items that belong to this seller
                    const sellerItems = order.items.filter(item => 
                      products.some(p => p.name.toLowerCase() === item.product_name.toLowerCase())
                    );
                    const subtotal = sellerItems.reduce((sum, item) => sum + (item.qty * item.price), 0);

                    return (
                      <div className="order-card" key={order.id}>
                        <div className="order-card-header">
                          <span>Order ID: #{order.id}</span>
                          <span>{new Date(order.created_at).toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="order-items-summary">
                          {sellerItems.map((item) => (
                            <div className="order-item-row" key={item.id}>
                              <span>{item.product_name} (x{item.qty})</span>
                              <span>{formatIDR(item.qty * item.price)}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ fontSize: '13px', color: '#666', borderTop: '1px dashed #eaeaea', paddingTop: '10px', marginBottom: '10px' }}>
                          <div><strong>Alamat Pengiriman:</strong> {order.address}</div>
                          <div><strong>Kurir:</strong> {order.courier}</div>
                          <div><strong>Metode Pembayaran:</strong> {order.payment_method}</div>
                        </div>
                        <div className="order-card-footer">
                          <span>Status: <strong style={{ color: 'var(--green)' }}>{order.status}</strong></span>
                          <span>Subtotal Saya: <strong>{formatIDR(subtotal)}</strong></span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
      {/* CUSTOM ALERT MODAL */}
      <div className={`custom-alert-overlay ${customAlert.isOpen ? 'show' : ''}`} onClick={closeAlert}>
        <div className="custom-alert-card" onClick={(e) => e.stopPropagation()}>
          <div className="custom-alert-icon">
            {getAlertIcon()}
          </div>
          {customAlert.title && <h3 className="custom-alert-title">{customAlert.title}</h3>}
          <p className="custom-alert-message">{customAlert.message}</p>
          <button type="button" className="custom-alert-btn" onClick={closeAlert}>
            OK
          </button>
        </div>
      </div>

    </div>
  );
}
