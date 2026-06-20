"use client";

import React, { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (res.ok && data.user && data.user.role === 'admin') {
        setUser(data.user);
        await fetchData();
      } else {
        window.location.href = '/';
      }
    } catch (_) {
      window.location.href = '/';
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      // 1. Fetch Users
      const usersRes = await fetch('/api/admin/users');
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        setUsers(usersData || []);
      }

      // 2. Fetch Orders
      const ordersRes = await fetch('/api/admin/orders');
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData || []);
      }

      // 3. Fetch Products
      const productsRes = await fetch('/api/products');
      if (productsRes.ok) {
        const productsData = await productsRes.json();
        setProducts(productsData || []);
      }
    } catch (err) {
      console.error("Error fetching admin data:", err);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: userId, role: newRole })
      });
      const data = await res.json();
      if (res.ok) {
        showAlert('Role user berhasil diubah', 'Role Diperbarui');
        fetchData();
      } else {
        showAlert(data.message || 'Gagal mengubah role', 'Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal mengubah role.', 'Koneksi Error');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!confirm('Apakah Anda yakin ingin menghapus user ini?')) return;
    try {
      const res = await fetch(`/api/admin/users?id=${userId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (res.ok) {
        showAlert('User berhasil dihapus', 'User Dihapus');
        fetchData();
      } else {
        showAlert(data.message || 'Gagal menghapus user', 'Hapus Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menghapus user.', 'Koneksi Error');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini dari seluruh situs?')) return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showAlert('Produk berhasil dihapus', 'Produk Dihapus');
        fetchData();
      } else {
        const data = await res.json();
        showAlert(data.message || 'Gagal menghapus produk', 'Hapus Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menghapus produk.', 'Koneksi Error');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (_) {
      showAlert('Logout gagal.', 'Logout Gagal');
    }
  };

  const formatIDR = (val) => {
    return `Rp. ${Number(val || 0).toLocaleString('id-ID')}`;
  };

  // Calculate statistics
  const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const totalUsers = users.length;
  const totalProductsCount = products.length;
  const totalOrdersCount = orders.length;

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#f4f7f6' }}>
        <p style={{ fontFamily: 'sans-serif', color: '#666' }}>Loading Admin Console...</p>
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
            <h1>Admin Console</h1>
            <p>Platform Control Center &amp; Moderation Panel</p>
          </div>
          <div className="dashboard-user-nav">
            <span className="user-badge" style={{ background: '#ffebee', color: '#d32f2f' }}>
              <i className="fa-solid fa-user-shield"></i> {user.name} ({user.email})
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
              <i className="fa-solid fa-money-bill-wave"></i>
            </div>
            <div className="stats-info">
              <h3>{formatIDR(totalRevenue)}</h3>
              <p>Total Pendapatan</p>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon blue">
              <i className="fa-solid fa-users"></i>
            </div>
            <div className="stats-info">
              <h3>{totalUsers}</h3>
              <p>Total Pengguna</p>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon orange">
              <i className="fa-solid fa-box"></i>
            </div>
            <div className="stats-info">
              <h3>{totalProductsCount}</h3>
              <p>Total Produk</p>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon purple">
              <i className="fa-solid fa-cart-shopping"></i>
            </div>
            <div className="stats-info">
              <h3>{totalOrdersCount}</h3>
              <p>Total Transaksi</p>
            </div>
          </div>
        </div>

        {/* WORKSPACE SECTIONS */}
        <div className="dashboard-panel-grid">
          
          {/* USER MANAGEMENT SECTION */}
          <section className="admin-card-section">
            <h2><i className="fa-solid fa-users-gear"></i> Manajemen Pengguna</h2>
            <div className="admin-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Tanggal Terdaftar</th>
                    <th>Role</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td style={{ fontSize: '12px', color: '#888' }}>{u.id}</td>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td>{new Date(u.created_at).toLocaleDateString('id-ID')}</td>
                      <td>
                        <span className={`badge-role ${u.role}`}>
                          {u.role}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <select 
                            className="role-select-admin"
                            value={u.role}
                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                            disabled={u.id === user.id} // prevent self-demotion
                          >
                            <option value="buyer">buyer</option>
                            <option value="seller">seller</option>
                            <option value="admin">admin</option>
                          </select>
                          <button 
                            type="button"
                            className="dashboard-action-btn delete"
                            onClick={() => handleDeleteUser(u.id)}
                            disabled={u.id === user.id} // prevent deleting self
                            title="Hapus Pengguna"
                          >
                            <i className="fa-solid fa-trash-can"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* GLOBAL CATALOG SECTION */}
          <section className="admin-card-section">
            <h2><i className="fa-solid fa-boxes-stacked"></i> Katalog Produk Global</h2>
            <div className="admin-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Gambar</th>
                    <th>Nama Produk</th>
                    <th>Kategori</th>
                    <th>Seller ID</th>
                    <th>Harga</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <img className="dashboard-thumb" src={p.image} alt={p.name} />
                      </td>
                      <td><strong>{p.name}</strong></td>
                      <td>
                        <span className="badge-role buyer">
                          {p.category}
                        </span>
                      </td>
                      <td style={{ fontSize: '12px', color: '#888' }}>{p.seller_id ? p.seller_id : 'Default Platform'}</td>
                      <td>{formatIDR(p.price)}</td>
                      <td>
                        <button 
                          type="button"
                          className="dashboard-action-btn delete"
                          onClick={() => handleDeleteProduct(p.id)}
                          title="Hapus dari Site"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* PLATFORM-WIDE CHECKOUTS */}
          <section className="admin-card-section">
            <h2><i className="fa-solid fa-receipt"></i> Riwayat Transaksi Platform</h2>
            <div className="order-list">
              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 10px', color: '#888' }}>
                  Belum ada transaksi di platform.
                </div>
              ) : (
                [...orders].reverse().map((order) => (
                  <div className="order-card" key={order.id}>
                    <div className="order-card-header">
                      <span>Order ID: #{order.id} (User ID: {order.user_id})</span>
                      <span>{new Date(order.created_at).toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="order-items-summary">
                      {order.items.map((item) => (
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
                      <span>Total Transaksi: <strong>{formatIDR(order.total)}</strong></span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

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
