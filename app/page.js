"use client";

import React, { useState, useEffect, useRef } from 'react';

// Product Catalog
const FLASH_PRODUCTS = [
  {
    id: 'f1',
    name: 'Ayam Utuh Negri',
    price: 45000,
    oldPrice: 53000,
    discount: '-15%',
    rating: 5,
    image: 'https://i.pinimg.com/736x/6a/16/68/6a16689a0ccd7a3377bab677627f5215.jpg',
    description: 'Ayam Utuh Negri segar berkualitas premium, dipotong higienis, bersih dan bebas bahan pengawet. Sangat cocok untuk hidangan panggangan maupun sup keluarga.'
  },
  {
    id: 'f2',
    name: 'Anggur Hijau 500g',
    price: 60000,
    oldPrice: 71000,
    discount: '-15%',
    rating: 5,
    image: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/101/MTA-109622764/no-brand_anggur-shine-muscat-450gr_full01.jpg',
    description: 'Anggur hijau Shine Muscat manis tanpa biji dengan tekstur renyah dan berair. Dipetik langsung dari kebun terbaik untuk menjaga kesegaran buah.'
  },
  {
    id: 'f3',
    name: 'Wortel Organik 500g',
    price: 39000,
    oldPrice: 46000,
    discount: '-15%',
    rating: 5,
    image: 'https://i.pinimg.com/736x/4a/cc/5f/4acc5f804f89cd17ef7efe9d87c2e37b.jpg',
    description: 'Wortel organik bebas pestisida, kaya akan vitamin A dan antioksidan. Segar dan manis alami, ideal untuk jus sehat maupun pelengkap masakan.'
  },
  {
    id: 'f4',
    name: 'Brokoli Segar 500g',
    price: 20000,
    oldPrice: 24000,
    discount: '-15%',
    rating: 5,
    image: 'https://solvent-production.s3.amazonaws.com/media/images/products/2021/11/DSC_0231.JPG',
    description: 'Brokoli hijau segar pilihan yang kaya akan serat dan nutrisi penting. Sangat baik untuk mendukung kesehatan pencernaan dan daya tahan tubuh.'
  }
];

const OUR_PRODUCTS = [
  {
    id: 'o1',
    name: 'Bayem Ungu 500g',
    price: 12000,
    oldPrice: 24000,
    discount: 'Sale 50%',
    rating: 5,
    image: 'https://i.pinimg.com/1200x/ae/0a/f7/ae0af76977e2e220170d52ea4e508afd.jpg',
    description: 'Bayam ungu segar kaya zat besi dan serat. Memberikan warna masakan yang menarik dan kandungan gizi tinggi bagi pertumbuhan anak.'
  },
  {
    id: 'o2',
    name: 'Timun Jepang 700gr',
    price: 13000,
    rating: 5,
    image: 'https://i.pinimg.com/736x/42/36/79/423679d25ddeca44934051ea5004e945.jpg',
    description: 'Timun Jepang (Kyuri) segar dengan kulit hijau gelap, renyah dan memiliki sedikit biji. Pilihan terbaik untuk salad dan masakan Jepang.'
  },
  {
    id: 'o3',
    name: 'Paru Sapi 500Gr',
    price: 55000,
    rating: 5,
    image: 'https://down-id.img.susercontent.com/file/id-11134207-7r98v-ltp4kqt179yb23',
    description: 'Paru sapi segar pilihan, dibersihkan dengan baik dan siap diolah menjadi masakan paru goreng ketumbar atau balado yang gurih.'
  },
  {
    id: 'o4',
    name: 'Selada Hijau',
    price: 9000,
    rating: 5,
    image: 'https://img.freepik.com/premium-photo/fresh-green-lettuce-isolated-white-background_183587-275.jpg',
    description: 'Daun selada hijau segar renyah. Sangat baik sebagai lalapan sehat, isian burger, sandwhich, atau bahan utama salad sayur segar.'
  },
  {
    id: 'o5',
    name: 'Kiwi Segar 454g',
    price: 34500,
    rating: 5,
    image: 'https://www.pngitem.com/pimgs/m/297-2972590_kiwifruit-packaging-zespri-hd-png-download.png',
    description: 'Buah kiwi Zespri pilihan dengan rasa manis-asam segar berlimpah vitamin C. Cocok dikonsumsi langsung atau pelengkap dessert.'
  },
  {
    id: 'o6',
    name: 'Bawang Merah 500Gr',
    price: 23780,
    rating: 5,
    image: 'https://cf.shopee.co.id/file/3d1fd2186e7306fb2b22bb73fb5ca19e',
    description: 'Bawang merah lokal berkualitas, padat, beraroma kuat dan segar. Bumbu dasar wajib untuk melezatkan aneka masakan Nusantara.'
  },
  {
    id: 'o7',
    name: 'Jagung',
    price: 10000,
    rating: 5,
    image: 'https://img.freepik.com/premium-photo/fresh-corn-isolated-white-background_252965-1183.jpg',
    description: 'Jagung manis segar berkualitas tinggi. Butiran jagung yang renyah dan manis alami, cocok untuk jagung bakar atau sop hangat.'
  },
  {
    id: 'o8',
    name: 'Cabai Merah',
    price: 26378,
    rating: 5,
    image: 'https://vasifood.com.vn/wp-content/uploads/2021/03/5-1.jpg',
    description: 'Cabai merah segar pilihan dengan tingkat kepedasan seimbang. Menghasilkan warna merah alami dan cita rasa pedas nikmat pada sambal Anda.'
  },
  {
    id: 'o9',
    name: 'Daun Mint',
    price: 10000,
    oldPrice: 15000,
    discount: 'Sale 50%',
    rating: 5,
    image: 'https://i.pinimg.com/1200x/f1/b5/ea/f1b5ea6868bac67daf59673933a529ae.jpg',
    description: 'Daun mint segar dengan aroma dingin menyegarkan. Sempurna untuk minuman segar (mojito), teh herbal hangat, atau hiasan hidangan pencuci mulut.'
  },
  {
    id: 'o10',
    name: 'Daging Kambing 1Kg',
    price: 48970,
    rating: 5,
    image: 'https://images.tokopedia.net/img/cache/200-square/VqbcmM/2023/1/8/02f7d67a-d4d8-4c10-a614-e379b84b61f1.jpg',
    description: 'Daging kambing lokal segar pilihan dengan tekstur empuk. Cocok diolah menjadi sate madura, gulai kambing, sup hangat, atau tongseng gurih.'
  }
];

const FLASH_PRODUCTS_WITH_SELLER = FLASH_PRODUCTS.map(p => ({ ...p, seller_name: p.seller_name || 'Fresh Organic Seller' }));
const OUR_PRODUCTS_WITH_SELLER = OUR_PRODUCTS.map(p => ({ ...p, seller_name: p.seller_name || 'Fresh Organic Seller' }));
const ALL_PRODUCTS = [...FLASH_PRODUCTS_WITH_SELLER, ...OUR_PRODUCTS_WITH_SELLER];

function FlyingItem({ item, onComplete }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setActive(true), 20);
    const endTimer = setTimeout(() => {
      onComplete();
    }, 820);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, []);

  const style = active
    ? {
        position: 'fixed',
        left: `${item.endLeft}px`,
        top: `${item.endTop}px`,
        transform: 'translate(-50%, -50%) scale(0.1)',
        opacity: 0,
        transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        zIndex: 9999,
        pointerEvents: 'none',
      }
    : {
        position: 'fixed',
        left: `${item.startLeft}px`,
        top: `${item.startTop}px`,
        transform: 'translate(-50%, -50%) scale(1.2)',
        opacity: 1,
        zIndex: 9999,
        pointerEvents: 'none',
      };

  return (
    <div style={style} className="flying-cart-item">
      <img
        src={item.image}
        alt="flying item"
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid #2f7a42',
          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          background: '#fff'
        }}
      />
    </div>
  );
}

export default function Home() {
  // Custom Alert State
  const [customAlert, setCustomAlert] = useState({ isOpen: false, message: '', title: '' });
  const [alertQueue, setAlertQueue] = useState([]);
  const [alertCallback, setAlertCallback] = useState(null);

  const showAlert = (message, title = 'Perhatian', callback = null) => {
    setAlertQueue(prev => [...prev, { message, title, callback }]);
  };

  useEffect(() => {
    if (!customAlert.isOpen && alertQueue.length > 0) {
      const nextAlert = alertQueue[0];
      setCustomAlert({
        isOpen: true,
        message: nextAlert.message,
        title: nextAlert.title
      });
      setAlertCallback(() => nextAlert.callback || null);
      setAlertQueue(prev => prev.slice(1));
    }
  }, [alertQueue, customAlert.isOpen]);

  const closeAlert = () => {
    if (customAlert.isOpen) {
      setCustomAlert(prev => ({ ...prev, isOpen: false }));
      if (alertCallback) {
        alertCallback();
        setAlertCallback(null);
      }
    }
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

  // Global / User State
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState({ items: [], count: 0, total: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  // New features state
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Overlay / Popups States
  const [isSidebarActive, setIsSidebarActive] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isToastOpen, setIsToastOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [successCheckoutData, setSuccessCheckoutData] = useState(null);
  const [flyingItems, setFlyingItems] = useState([]);
  const [cartToastProduct, setCartToastProduct] = useState(null);
  const [isCartToastOpen, setIsCartToastOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);

  // Forms Input States
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', role: 'buyer' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [checkoutForm, setCheckoutForm] = useState({ address: '', courier: 'JNE', paymentMethod: 'Bank Transfer' });
  const [dashboardProductForm, setDashboardProductForm] = useState({ name: '', price: '', oldPrice: '', category: 'fruit', image: '', description: '' });
  const [editingProductId, setEditingProductId] = useState(null);

  // Search filter state
  const [searchQuery, setSearchQuery] = useState('');

  // Countdown timers state (in seconds)
  const [flashTime, setFlashTime] = useState(3 * 86400 + 23 * 3600 + 19 * 60 + 56);
  const [promoTime, setPromoTime] = useState(2 * 3600 + 18 * 60 + 46);
  const [settings, setSettings] = useState({ flash_sale_end: null, promo_sale_end: null });

  // Refs for closing popups when clicked outside
  const registerRef = useRef(null);
  const loginRef = useRef(null);
  const detailRef = useRef(null);
  const cartRef = useRef(null);
  const wishlistRef = useRef(null);
  const checkoutRef = useRef(null);
  const profileRef = useRef(null);
  const dashboardRef = useRef(null);

  // Page mount animations & session sync & products fetch
  useEffect(() => {
    setIsLoaded(true);
    checkSession();
    fetchProducts();
    fetchSettings();
  }, []);

  // Sync data when user logged in state changes
  useEffect(() => {
    if (user) {
      fetchCart();
      fetchWishlist();
      fetchOrders();
    } else {
      setCart({ items: [], count: 0, total: 0 });
      setWishlist([]);
      setOrders([]);
    }
  }, [user]);

  // Flash Sale Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      if (settings.flash_sale_end) {
        const now = new Date().getTime();
        const end = new Date(settings.flash_sale_end).getTime();
        setFlashTime(Math.max(0, Math.floor((end - now) / 1000)));
      } else {
        setFlashTime((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [settings.flash_sale_end]);

  // Promo Sale Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      if (settings.promo_sale_end) {
        const now = new Date().getTime();
        const end = new Date(settings.promo_sale_end).getTime();
        setPromoTime(Math.max(0, Math.floor((end - now) / 1000)));
      } else {
        setPromoTime((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [settings.promo_sale_end]);

  // Sync esc key to close all overlays
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSidebarActive(false);
        setIsRegisterOpen(false);
        setIsLoginOpen(false);
        setSelectedProduct(null);
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsCheckoutOpen(false);
        setIsProfileOpen(false);
        setIsDashboardOpen(false);
        closeAlert();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Document class control for popup open
  useEffect(() => {
    const popupOpen = isRegisterOpen || isLoginOpen || selectedProduct || isCartOpen || isWishlistOpen || isCheckoutOpen || isProfileOpen || isDashboardOpen || successCheckoutData || customAlert.isOpen;
    if (popupOpen) {
      document.documentElement.classList.add('popup-open');
    } else {
      document.documentElement.classList.remove('popup-open');
    }
  }, [isRegisterOpen, isLoginOpen, selectedProduct, isCartOpen, isWishlistOpen, isCheckoutOpen, isProfileOpen, isDashboardOpen, successCheckoutData, customAlert.isOpen]);

  // Auto close cart toast
  useEffect(() => {
    if (isCartToastOpen) {
      const timer = setTimeout(() => {
        setIsCartToastOpen(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isCartToastOpen]);

  // Authentication Calls
  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        if (data.user.role === 'seller') {
          window.location.href = '/seller';
        } else if (data.user.role === 'admin') {
          window.location.href = '/admin';
        }
      }
    } catch (_) {}
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm)
      });
      const data = await res.json();
      if (res.ok) {
        setRegisterForm({ name: '', email: '', password: '', role: 'buyer' });
        setIsRegisterOpen(false);
        setIsLoginOpen(true);
        showAlert('Registrasi berhasil! Silakan login.', 'Registrasi Berhasil');
      } else {
        showAlert(data.message || 'Registrasi gagal', 'Registrasi Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Coba lagi.', 'Koneksi Error');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();
      if (res.ok) {
        setLoginForm({ email: '', password: '' });
        setUser(data.user);
        setIsLoginOpen(false);
        
        const welcomeMessage = 'Login berhasil! Selamat datang kembali, ' + data.user.name + '.';
        const callback = () => {
          if (data.user.role === 'seller') {
            window.location.href = '/seller';
          } else if (data.user.role === 'admin') {
            window.location.href = '/admin';
          }
        };
        showAlert(welcomeMessage, 'Login Berhasil', callback);
      } else {
        showAlert(data.message || 'Email atau password salah', 'Login Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Coba lagi.', 'Koneksi Error');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setIsSidebarActive(false);
      showAlert('Anda berhasil logout.', 'Logout Sukses');
    } catch (_) {
      showAlert('Logout gagal.', 'Logout Gagal');
    }
  };

  // Settings API Interactions
  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch (err) {
      console.error("Gagal mengambil pengaturan:", err);
    }
  };

  // Products API Interactions
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        } else {
          setProducts(ALL_PRODUCTS);
        }
      } else {
        setProducts(ALL_PRODUCTS);
      }
    } catch (_) {
      setProducts(ALL_PRODUCTS);
    }
  };

  // Wishlist API Interactions
  const fetchWishlist = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/wishlist');
      if (res.ok) {
        const data = await res.json();
        setWishlist(data || []);
      }
    } catch (_) {}
  };

  const toggleWishlist = async (productId) => {
    if (!user) {
      showToastAndPromptLogin();
      return;
    }
    try {
      const res = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      });
      if (res.ok) {
        fetchWishlist();
      } else {
        const data = await res.json();
        showAlert(data.message || 'Gagal mengubah wishlist', 'Wishlist Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error saat mengubah wishlist.', 'Koneksi Error');
    }
  };

  const isProductWishlisted = (productId) => {
    return wishlist.some(item => String(item.product_id) === String(productId));
  };

  // Order API Interactions
  const fetchOrders = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data || []);
      }
    } catch (_) {}
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/cart/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          address: checkoutForm.address,
          courier: checkoutForm.courier,
          payment_method: checkoutForm.paymentMethod
        })
      });
      const data = await res.json();
      if (res.ok) {
        setCart({ items: [], count: 0, total: 0 });
        setSuccessCheckoutData(data.order);
        setIsCheckoutOpen(false);
        setIsCartOpen(false);
        setCheckoutForm({ address: '', courier: 'JNE', paymentMethod: 'Bank Transfer' });
        fetchOrders();
      } else {
        showAlert(data.message || 'Checkout gagal', 'Checkout Gagal');
      }
    } catch (_) {
      showAlert('Checkout gagal karena kesalahan jaringan.', 'Koneksi Error');
    }
  };

  // Seller Dashboard Actions
  const handleProductFormSubmit = async (e) => {
    e.preventDefault();
    const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
    const method = editingProductId ? 'PATCH' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dashboardProductForm)
      });
      const data = await res.json();
      if (res.ok) {
        showAlert(editingProductId ? 'Produk berhasil diupdate' : 'Produk berhasil ditambahkan', 'Produk Disimpan');
        setDashboardProductForm({ name: '', price: '', oldPrice: '', category: 'fruit', image: '', description: '' });
        setEditingProductId(null);
        fetchProducts();
      } else {
        showAlert(data.message || 'Gagal menyimpan produk', 'Simpan Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menyimpan produk.', 'Koneksi Error');
    }
  };

  const handleEditProductClick = (product) => {
    setEditingProductId(product.id);
    setDashboardProductForm({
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
      const data = await res.json();
      if (res.ok) {
        showAlert('Produk berhasil dihapus', 'Produk Dihapus');
        fetchProducts();
      } else {
        showAlert(data.message || 'Gagal menghapus produk', 'Hapus Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menghapus produk.', 'Koneksi Error');
    }
  };

  // Cart API interactions
  const fetchCart = async () => {
    try {
      const res = await fetch('/api/cart/items');
      if (res.ok) {
        const data = await res.json();
        setCart({
          items: data.items || [],
          count: data.count || 0,
          total: data.total || 0
        });
      }
    } catch (_) {}
  };

  const addProductToCart = async (product, openCart = false, e = null) => {
    if (!user) {
      showToastAndPromptLogin();
      return;
    }

    try {
      const res = await fetch('/api/cart/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_name: product.name,
          product_image: product.image,
          price: product.price,
          qty: 1
        })
      });
      const data = await res.json();
      if (res.ok) {
        setCart({
          items: data.items || [],
          count: data.count || 0,
          total: data.total || 0
        });
        if (openCart) {
          setSelectedProduct(null);
          setIsCartOpen(true);
        } else {
          setCartToastProduct(product);
          setIsCartToastOpen(true);

          const cartBtn = document.querySelector('.cart-btn');
          const cartRect = cartBtn ? cartBtn.getBoundingClientRect() : { left: window.innerWidth - 80, top: 20 };
          
          let btnRect;
          if (e && e.currentTarget) {
            btnRect = e.currentTarget.getBoundingClientRect();
          } else {
            btnRect = { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 40, height: 40 };
          }
          
          const newItem = {
            id: String(Date.now() + Math.random()),
            image: product.image,
            startLeft: btnRect.left + btnRect.width / 2,
            startTop: btnRect.top + btnRect.height / 2,
            endLeft: cartRect.left + cartRect.width / 2,
            endTop: cartRect.top + cartRect.height / 2,
          };
          setFlyingItems(prev => [...prev, newItem]);
        }
      } else {
        showAlert(data.message || 'Gagal menambahkan ke keranjang', 'Gagal');
      }
    } catch (_) {
      showAlert('Koneksi error. Gagal menambahkan ke keranjang.', 'Koneksi Error');
    }
  };

  const handleComplete = (id) => {
    setFlyingItems(prev => prev.filter(item => item.id !== id));
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 400);
  };

  const updateCartQty = async (itemId, currentQty, action) => {
    const nextQty = action === 'inc' ? currentQty + 1 : currentQty - 1;
    try {
      if (nextQty <= 0) {
        await deleteCartItem(itemId);
      } else {
        const res = await fetch(`/api/cart/items/${itemId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ qty: nextQty })
        });
        const data = await res.json();
        if (res.ok) {
          setCart({
            items: data.items || [],
            count: data.count || 0,
            total: data.total || 0
          });
        }
      }
    } catch (_) {
      showAlert('Gagal memperbarui kuantitas.', 'Error');
    }
  };

  const deleteCartItem = async (itemId) => {
    try {
      const res = await fetch(`/api/cart/items/${itemId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (res.ok) {
        setCart({
          items: data.items || [],
          count: data.count || 0,
          total: data.total || 0
        });
      }
    } catch (_) {
      showAlert('Gagal menghapus produk dari keranjang.', 'Error');
    }
  };

  // Helper interactions
  const showToastAndPromptLogin = () => {
    setSelectedProduct(null);
    setIsToastOpen(true);
    setTimeout(() => setIsToastOpen(false), 1800);
    setTimeout(() => setIsLoginOpen(true), 250);
  };

  const handleProfileClick = () => {
    if (user) {
      setIsProfileOpen(true);
    } else {
      showToastAndPromptLogin();
    }
  };

  const handleCartIconClick = () => {
    if (user) {
      setIsCartOpen(true);
    } else {
      showToastAndPromptLogin();
    }
  };

  // Format Helper
  const formatIDR = (val) => {
    return `Rp. ${Number(val || 0).toLocaleString('id-ID')}`;
  };

  // Timer formatting helpers
  const formatCountdown = (time) => {
    const days = Math.floor(time / 86400);
    const hours = Math.floor((time % 86400) / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;
    return {
      days: days.toString().padStart(2, '0'),
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0')
    };
  };

  const flashFormatted = formatCountdown(flashTime);
  const promoFormatted = formatCountdown(promoTime);

  // Dynamic products parsing
  const activeProducts = products.length > 0 ? products : ALL_PRODUCTS;

  const currentFlashProducts = activeProducts.filter(p => {
    const pid = String(p.id);
    return pid === '1' || pid === '2' || pid === '3' || pid === '4' || pid.startsWith('f');
  });

  const currentOurProducts = activeProducts.filter(p => {
    const pid = String(p.id);
    return !(pid === '1' || pid === '2' || pid === '3' || pid === '4' || pid.startsWith('f'));
  });

  // Search filtering logic
  const filteredProducts = activeProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  // Category filtering logic for Our Products
  const filteredOurProducts = selectedCategory
    ? currentOurProducts.filter(p => p.category === selectedCategory)
    : currentOurProducts;

  return (
    <div className={isLoaded ? "loaded" : ""}>
      
      {/* SIDE NAVIGATION */}
      <div 
        className={`sidebar ${isSidebarActive ? 'active' : ''}`} 
        aria-hidden={!isSidebarActive}
      >
        <button 
          className="close-btn" 
          onClick={() => setIsSidebarActive(false)}
          aria-label="Close menu"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        <ul className="sidebar-menu">
          <li><a href="#" className="active" onClick={(e) => { e.preventDefault(); setIsSidebarActive(false); }}><i className="fa-solid fa-house"></i> Home</a></li>
          {user && (
            <>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); setIsSidebarActive(false); setIsProfileOpen(true); }}>
                  <i className="fa-solid fa-receipt"></i> Riwayat Transaksi
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                  <i className="fa-solid fa-right-from-bracket"></i> Logout ({user.name})
                </a>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* HEADER */}
      <header className="main-header">
        <div className="header-container">
          <div className="header-left">
            <button 
              className="icon-btn" 
              onClick={() => setIsSidebarActive(true)}
              style={{ color: '#1b5e35', marginRight: '6px' }}
              aria-label="Toggle menu"
            >
              <i className="fa-solid fa-bars"></i>
            </button>
            <div className="logo-box">
              <img src="/Gambar/Logo.png" className="logo-img" alt="Logo SayurKu" />
              <span className="logo-text">SayurKu</span>
            </div>
          </div>

          <div className="header-center">
            <div className="search-box">
              <input 
                type="text" 
                placeholder="Search fresh vegetables..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-btn"><i className="fa-solid fa-magnifying-glass"></i></button>
            </div>
          </div>

          <div className="header-right">
            <button 
              className="icon-btn wishlist-btn" 
              onClick={() => { if (user) { setIsWishlistOpen(true); } else { showToastAndPromptLogin(); } }} 
              aria-label="Wishlist"
              title="Wishlist"
              style={{ color: '#ff3b30' }}
            >
              <i className="fa-regular fa-heart"></i>
              {wishlist.length > 0 && <span className="wishlist-badge">{wishlist.length}</span>}
            </button>

            <button 
              className="icon-btn profile-btn" 
              onClick={handleProfileClick} 
              aria-label="Account"
              title="Profile"
            >
              <i className="fa-regular fa-user"></i>
            </button>

            <button 
              className={`icon-btn cart-btn ${cartBounce ? 'cart-bounce' : ''}`} 
              onClick={handleCartIconClick} 
              aria-label="Cart"
              title="Cart"
            >
              <i className="fa-solid fa-cart-shopping"></i>
              <span className="cart-badge">{cart.count}</span>
            </button>
          </div>
        </div>
      </header>

      {/* RENDER SEARCH RESULTS MODE IF SEARCH QUERY EXISTS */}
      {searchQuery.trim() !== '' ? (
        <section className="search-results-section">
          <div className="search-results-header">
            <h2>Hasil Pencarian</h2>
            <p>Untuk: "<strong>{searchQuery}</strong>"</p>
          </div>
          
          <div className="products-grid search-results-grid">
            {filteredProducts.length === 0 ? (
              <div className="no-search-result">Produk tidak ditemukan</div>
            ) : (
              filteredProducts.map((product) => (
                <div className="product-item" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <div className="product-actions">
                      <button 
                        className={`action-btn ${isProductWishlisted(product.id) ? 'wishlisted' : ''}`} 
                        onClick={() => toggleWishlist(product.id)}
                      >
                        <i className={isProductWishlisted(product.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                      </button>
                      <button className="action-btn" onClick={() => setSelectedProduct(product)}><i className="fa-regular fa-eye"></i></button>
                    </div>
                    {product.oldPrice && (
                      <div className="discount-badge">
                        {product.discount || `-${Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%`}
                      </div>
                    )}
                  </div>
                  <p>{product.name}</p>
                  <div className="seller-name-badge">
                    <i className="fa-solid fa-store"></i> {product.seller_name}
                  </div>
                  <span className="price">
                    {formatIDR(product.price)}
                    {product.oldPrice && <del>{formatIDR(product.oldPrice)}</del>}
                  </span>
                  <div className="rating">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <button className="add-to-cart" onClick={(e) => addProductToCart(product, false, e)}><i className="fa-solid fa-bag-shopping"></i></button>
                </div>
              ))
            )}
          </div>
        </section>
      ) : (
        <>
          {/* HERO SECTION */}
          <section className="hero-section">
            <div className="hero-grid">
              <div className="hero-large banner-item">
                <img src="/Gambar/Baner 1.png" className="hero-img" alt="Banner 1" />
                <button 
                  className="banner-btn" 
                  onClick={() => { if (!user) { setIsRegisterOpen(true); } }}
                >
                  Shop Now <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>

              <div className="hero-column">
                <div className="hero-small banner-item">
                  <img src="/Gambar/Baner 2.png" className="hero-img" alt="Banner 2" />
                </div>
                <div className="hero-small banner-item">
                  <img src="/Gambar/Baner 3.png" className="hero-img" alt="Banner 3" />
                </div>
              </div>
            </div>
          </section>

          {/* FEATURES */}
          <section className="features-section">
            <div className="feature-item">
              <div className="icon"><i className="fa-solid fa-truck"></i></div>
              <h4>Free Shipping</h4>
              <p>Fast &amp; Safe Delivery</p>
            </div>

            <div className="feature-item">
              <div className="icon"><i className="fa-solid fa-shield-halved"></i></div>
              <h4>Secure Payment</h4>
              <p>100% Protected</p>
            </div>

            <div className="feature-item">
              <div className="icon"><i className="fa-solid fa-headset"></i></div>
              <h4>Customer Support</h4>
              <p>24/7 Ready</p>
            </div>

            <div className="feature-item">
              <div className="icon"><i className="fa-solid fa-box"></i></div>
              <h4>Money-Back Guarantee</h4>
              <p>30 Days Guarantee</p>
            </div>
          </section>

          {/* Popular Categories Section */}
          <section className="categories-section">
            <div className="section-header">
              <h2>Popular Categories</h2>
            </div>
            <div className="categories-grid">
              <div 
                className={`category-item ${selectedCategory === 'fruit' ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  const targetCategory = selectedCategory === 'fruit' ? null : 'fruit';
                  setSelectedCategory(targetCategory);
                  const section = document.querySelector('.ours-products-section');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                <img src="https://i.pinimg.com/1200x/8d/d8/8f/8dd88f2d461d5c769ffc5f8d8354a2d0.jpg" alt="Fresh Fruit" />
                <a>Fresh Fruit</a>
              </div>
              <div 
                className={`category-item ${selectedCategory === 'vegetable' ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  const targetCategory = selectedCategory === 'vegetable' ? null : 'vegetable';
                  setSelectedCategory(targetCategory);
                  const section = document.querySelector('.ours-products-section');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                <img src="https://i.pinimg.com/236x/85/52/db/8552dba99069af774f62877a2077e299.jpg" alt="Fresh Vegetables" />
                <a>Fresh Vegetables</a>
              </div>
              <div 
                className={`category-item ${selectedCategory === 'meat-fish' ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  const targetCategory = selectedCategory === 'meat-fish' ? null : 'meat-fish';
                  setSelectedCategory(targetCategory);
                  const section = document.querySelector('.ours-products-section');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                <img src="https://i.pinimg.com/1200x/df/b7/ea/dfb7ea7bd560f593bd788eb865c1f581.jpg" alt="Meat & Fish" />
                <a>Meat & Fish</a>
              </div>
            </div>
          </section>

          {/* FLASH SALES */}
          <section className="flash-sales-section">
            <div className="sales-header">
              <h2>Flash Sales</h2>
              <div className="countdown">
                <span>{flashFormatted.days}</span> :
                <span>{flashFormatted.hours}</span> :
                <span>{flashFormatted.minutes}</span> :
                <span>{flashFormatted.seconds}</span>
              </div>
            </div>

            <div className="products-grid">
              {currentFlashProducts.map((product) => (
                <div className="product-item" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <div className="product-actions">
                      <button 
                        className={`action-btn ${isProductWishlisted(product.id) ? 'wishlisted' : ''}`} 
                        onClick={() => toggleWishlist(product.id)}
                      >
                        <i className={isProductWishlisted(product.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                      </button>
                      <button className="action-btn" onClick={() => setSelectedProduct(product)}><i className="fa-regular fa-eye"></i></button>
                    </div>
                    {product.oldPrice && (
                      <div className="discount-badge">
                        {product.discount || `-${Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%`}
                      </div>
                    )}
                  </div>
                  <p>{product.name}</p>
                  <div className="seller-name-badge">
                    <i className="fa-solid fa-store"></i> {product.seller_name}
                  </div>
                  <span className="price">
                    {formatIDR(product.price)}
                    {product.oldPrice && <del>{formatIDR(product.oldPrice)}</del>}
                  </span>
                  <div className="rating">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <button className="add-to-cart" onClick={(e) => addProductToCart(product, false, e)}><i className="fa-solid fa-bag-shopping"></i></button>
                </div>
              ))}
            </div>
          </section>

          {/* PROMO SECTION */}
          <section className="promo-section">
            <div className="promo-grid">
              <div className="promo-item blue">
                <div className="promo-content">
                  <p className="promo-subtitle">BEST DEALS</p>
                  <h2 className="promo-title">Sale of the Month</h2>
                  <div className="promo-countdown">
                    <span>{promoFormatted.days}</span> :
                    <span>{promoFormatted.hours}</span> :
                    <span>{promoFormatted.minutes}</span> :
                    <span>{promoFormatted.seconds}</span>
                  </div>
                  <button className="shop-now-btn" onClick={() => { if (!user) setIsRegisterOpen(true); }}>Shop Now →</button>
                </div>
                <img src="/Gambar/Promosi.png" alt="Best deals promotion" className="promo-img" />
              </div>

              <div className="promo-item black">
                <div className="promo-content">
                  <p className="promo-subtitle">85% FAT FREE</p>
                  <h2 className="promo-title">Low-Fat Meat</h2>
                  <p className="promo-price">Started at Rp.99.000</p>
                  <button className="shop-now-btn" onClick={() => { if (!user) setIsRegisterOpen(true); }}>Shop Now →</button>
                </div>
                <img src="/Gambar/Promosi 2.png" alt="Low-fat meat promotion" className="promo-img" />
              </div>

              <div className="promo-item yellow">
                <div className="promo-content">
                  <p className="promo-subtitle">SUMMER SALE</p>
                  <h2 className="promo-title">100% Fresh Fruit</h2>
                  <p className="promo-price">Up to 64% OFF</p>
                  <button className="shop-now-btn" onClick={() => { if (!user) setIsRegisterOpen(true); }}>Shop Now →</button>
                </div>
                <img src="/Gambar/Promosi 3.png" alt="Fresh fruit promotion" className="promo-img" />
              </div>
            </div>
          </section>

          {/* OUR PRODUCTS */}
          <section className="ours-products-section">
            <div className="section-header">
              <h2>Our Products {selectedCategory && <span style={{fontSize: '14px', fontWeight: 'normal', color: '#666'}}>({selectedCategory})</span>}</h2>
              <a 
                href="#" 
                className="view-all" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  setSelectedCategory(null); 
                  const section = document.querySelector('.ours-products-section');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                View All →
              </a>
            </div>

            <div className="products-grid">
              {filteredOurProducts.length === 0 ? (
                <div style={{gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: '#888'}}>
                  Tidak ada produk dalam kategori ini.
                </div>
              ) : (
                filteredOurProducts.map((product) => (
                  <div className="product-item" key={product.id}>
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      <div className="product-actions">
                        <button 
                          className={`action-btn ${isProductWishlisted(product.id) ? 'wishlisted' : ''}`} 
                          onClick={() => toggleWishlist(product.id)}
                        >
                          <i className={isProductWishlisted(product.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                        </button>
                        <button className="action-btn" onClick={() => setSelectedProduct(product)}><i className="fa-regular fa-eye"></i></button>
                      </div>
                      {product.oldPrice && (
                        <div className="discount-badge">
                          {product.discount || `-${Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%`}
                        </div>
                      )}
                    </div>
                    <p>{product.name}</p>
                    <div className="seller-name-badge">
                      <i className="fa-solid fa-store"></i> {product.seller_name}
                    </div>
                    <span className="price">
                      {formatIDR(product.price)}
                      {product.oldPrice && <del>{formatIDR(product.oldPrice)}</del>}
                    </span>
                    <div className="rating">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                    <button className="add-to-cart" onClick={(e) => addProductToCart(product, false, e)}><i className="fa-solid fa-bag-shopping"></i></button>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {/* REGISTER POPUP */}
      <div 
        ref={registerRef}
        onClick={(e) => { if (e.target === registerRef.current) setIsRegisterOpen(false); }}
        className={`popup-overlay ios ${isRegisterOpen ? 'show' : ''}`}
        aria-hidden={!isRegisterOpen}
      >
        <div className="ios-card">
          <div className="ios-image">
            <img src="/Gambar/PopUp.png" alt="Registration popup banner" />
          </div>

          <div className="ios-body">
            <h2>Create an account<br /><span className="muted">with SayurKu</span></h2>

            <form onSubmit={handleRegisterSubmit}>
              <div className="ios-input-row">
                <input 
                  type="text" 
                  placeholder="Nama lengkap" 
                  required 
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                />
              </div>

              <div className="ios-input-row">
                <input 
                  type="email" 
                  placeholder="email@contoh.com" 
                  required 
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                />
              </div>

              <div className="ios-input-row">
                <input 
                  type="password" 
                  placeholder="Masukkan password" 
                  required 
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                />
              </div>

              <div className="ios-input-row" style={{ marginBottom: '16px' }}>
                <select 
                  required
                  value={registerForm.role || 'buyer'}
                  onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    background: '#fff',
                    outline: 'none',
                    fontSize: '14px',
                    color: '#333'
                  }}
                >
                  <option value="buyer">Daftar Sebagai: Buyer (Pembeli)</option>
                  <option value="seller">Daftar Sebagai: Seller (Penjual)</option>
                </select>
              </div>

              <button type="submit" className="ios-cta">
                Register
              </button>
            </form>

            <p className="have-account">
              Apakah anda sudah punya akun?
              <a 
                href="#" 
                className="login-link" 
                onClick={(e) => { e.preventDefault(); setIsRegisterOpen(false); setIsLoginOpen(true); }}
              >
                Login
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* LOGIN POPUP */}
      <div 
        ref={loginRef}
        onClick={(e) => { if (e.target === loginRef.current) setIsLoginOpen(false); }}
        className={`popup-overlay ios ${isLoginOpen ? 'show' : ''}`} 
        aria-hidden={!isLoginOpen}
      >
        <div className="ios-card">
          <div className="ios-image">
            <img src="/Gambar/PopUp.png" alt="Login popup banner" />
          </div>

          <div className="ios-body">
            <h2>Welcome back<br /><span className="muted">login to SayurKu</span></h2>

            <form onSubmit={handleLoginSubmit}>
              <div className="ios-input-row">
                <input 
                  type="email" 
                  placeholder="email@contoh.com" 
                  required 
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                />
              </div>

              <div className="ios-input-row">
                <input 
                  type="password" 
                  placeholder="Masukkan password" 
                  required 
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                />
              </div>

              <button type="submit" className="ios-cta">
                Login
              </button>
            </form>

            <p className="have-account">
              Belum punya akun?
              <a 
                href="#" 
                className="login-link" 
                onClick={(e) => { e.preventDefault(); setIsLoginOpen(false); setIsRegisterOpen(true); }}
              >
                Register
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* LOGIN TOAST */}
      <div className={`login-toast ${isToastOpen ? 'show' : ''}`} aria-hidden={!isToastOpen}>
        <i className="fa-solid fa-circle-info"></i>
        <span>Silakan login terlebih dahulu</span>
      </div>

      {/* CART TOAST */}
      {cartToastProduct && (
        <div className={`cart-toast ${isCartToastOpen ? 'show' : ''}`} aria-hidden={!isCartToastOpen}>
          <img src={cartToastProduct.image} alt={cartToastProduct.name} className="cart-toast-img" />
          <div className="cart-toast-content">
            <span className="cart-toast-title">Berhasil Ditambahkan</span>
            <span className="cart-toast-desc">{cartToastProduct.name} masuk keranjang</span>
          </div>
        </div>
      )}

      {/* PRODUCT VIEW POPUP */}
      {selectedProduct && (
        <div 
          ref={detailRef}
          onClick={(e) => { if (e.target === detailRef.current) setSelectedProduct(null); }}
          className="popup-overlay ios show" 
          aria-hidden="false"
        >
          <div className="ios-card view-card">
            <button 
              type="button" 
              className="view-close" 
              onClick={() => setSelectedProduct(null)} 
              aria-label="Close detail"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="view-layout">
              <div className="view-gallery">
                <div className="view-badge">Detail Produk</div>
                <img src={selectedProduct.image} alt={selectedProduct.name} className="view-main-image" />

                <div className="view-mini-info">
                  <div className="mini-info">
                    <span>Harga</span>
                    <strong>{formatIDR(selectedProduct.price)}</strong>
                  </div>
                  <div className="mini-info">
                    <span>Diskon</span>
                    <strong>{selectedProduct.discount || (selectedProduct.oldPrice ? `-${Math.round(((selectedProduct.oldPrice - selectedProduct.price) / selectedProduct.oldPrice) * 100)}%` : '-')}</strong>
                  </div>
                  <div className="mini-info">
                    <span>Rating</span>
                    <strong>★★★★★</strong>
                  </div>
                </div>
              </div>

              <div className="view-info">
                <h2>{selectedProduct.name}</h2>
                <p className="view-desc">{selectedProduct.description}</p>

                <div className="view-price-row">
                  <span className="view-new-price">{formatIDR(selectedProduct.price)}</span>
                  {selectedProduct.oldPrice && <del className="view-old-price">{formatIDR(selectedProduct.oldPrice)}</del>}
                </div>
                
                <div className="view-section">
                  <h4>Informasi Produk</h4>
                  <p>Produk pilihan dengan kualitas segar langsung diproduksi secara higienis, bersih dan bebas bahan pengawet untuk kebutuhan nutrisi harian keluarga Anda.</p>
                </div>

                <div className="view-section">
                  <h4>Pilih Aksi</h4>
                  <div className="view-actions">
                    <button 
                      type="button" 
                      className="view-btn outline" 
                      onClick={(e) => addProductToCart(selectedProduct, false, e)}
                    >
                      <i className="fa-solid fa-bag-shopping"></i> Add to Cart
                    </button>
                    <button 
                      type="button" 
                      className="view-btn solid" 
                      onClick={() => addProductToCart(selectedProduct, true)}
                    >
                      <i className="fa-solid fa-bolt"></i> Buy Now
                    </button>
                  </div>
                  <p className="view-note">
                    Untuk menambahkan ke keranjang atau membeli langsung, silakan login terlebih dahulu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART POPUP */}
      <div 
        ref={cartRef}
        onClick={(e) => { if (e.target === cartRef.current) setIsCartOpen(false); }}
        className={`popup-overlay ios ${isCartOpen ? 'show' : ''}`} 
        aria-hidden={!isCartOpen}
      >
        <div className="ios-card cart-card">
          <button 
            type="button" 
            className="view-close cart-close" 
            onClick={() => setIsCartOpen(false)} 
            aria-label="Close cart"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <div className="cart-header">
            <h2>Keranjang Saya (<span>{cart.count}</span>)</h2>
          </div>

          <div className="cart-body">
            <div className="cart-items">
              {cart.items.length === 0 ? (
                <div className="cart-empty">
                  <i className="fa-solid fa-cart-shopping"></i>
                  <h3>Keranjang masih kosong</h3>
                  <p>Tambahkan produk dulu supaya bisa checkout.</p>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img className="cart-thumb" src={item.product_image} alt={item.product_name} />
                    <div className="cart-meta">
                      <h4>{item.product_name}</h4>
                      <div className="cart-sub">{item.qty} x {formatIDR(item.price)}</div>
                      <div className="cart-row">
                        <div className="cart-qty">
                          <button 
                            type="button" 
                            className="qty-btn" 
                            onClick={() => updateCartQty(item.id, item.qty, 'dec')}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button 
                            type="button" 
                            className="qty-btn" 
                            onClick={() => updateCartQty(item.id, item.qty, 'inc')}
                          >
                            +
                          </button>
                        </div>
                        <div className="cart-price">{formatIDR(item.qty * item.price)}</div>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      className="cart-remove" 
                      onClick={() => deleteCartItem(item.id)}
                      aria-label="Hapus"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {cart.items.length > 0 && (
            <div className="cart-footer">
              <div className="cart-summary">
                <span>{cart.count} Product</span>
                <strong>{formatIDR(cart.total)}</strong>
              </div>

              <button 
                type="button" 
                className="cart-checkout-btn" 
                onClick={() => setIsCheckoutOpen(true)}
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* WISHLIST POPUP */}
      <div 
        ref={wishlistRef}
        onClick={(e) => { if (e.target === wishlistRef.current) setIsWishlistOpen(false); }}
        className={`popup-overlay ios ${isWishlistOpen ? 'show' : ''}`}
        aria-hidden={!isWishlistOpen}
      >
        <div className="ios-card cart-card">
          <button 
            type="button" 
            className="view-close cart-close" 
            onClick={() => setIsWishlistOpen(false)} 
            aria-label="Close wishlist"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <div className="cart-header">
            <h2>Wishlist Saya (<span>{wishlist.length}</span>)</h2>
            <button 
              type="button" 
              className="cart-back-link" 
              onClick={() => setIsWishlistOpen(false)}
            >
              Back
            </button>
          </div>

          <div className="cart-body">
            <div className="cart-items">
              {wishlist.length === 0 ? (
                <div className="cart-empty">
                  <i className="fa-regular fa-heart" style={{ color: '#ff3b30' }}></i>
                  <h3>Wishlist masih kosong</h3>
                  <p>Simpan produk favoritmu di sini.</p>
                </div>
              ) : (
                wishlist.map((item) => {
                  const product = activeProducts.find(p => String(p.id) === String(item.product_id));
                  if (!product) return null;
                  return (
                    <div className="cart-item" key={item.id}>
                      <img className="cart-thumb" src={product.image} alt={product.name} />
                      <div className="cart-meta">
                        <h4>{product.name}</h4>
                        <div className="cart-sub">{formatIDR(product.price)}</div>
                        <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                          <button 
                            type="button" 
                            className="qty-btn"
                            style={{ width: 'auto', padding: '0 12px', borderRadius: '8px', fontSize: '12px' }}
                            onClick={() => {
                              addProductToCart(product, true);
                              setIsWishlistOpen(false);
                            }}
                          >
                            + Cart
                          </button>
                          <button 
                            type="button" 
                            className="qty-btn"
                            style={{ width: 'auto', padding: '0 12px', borderRadius: '8px', fontSize: '12px', color: '#ff3b30', borderColor: '#ff3b30' }}
                            onClick={() => toggleWishlist(product.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      <div 
        ref={checkoutRef}
        onClick={(e) => { if (e.target === checkoutRef.current) setIsCheckoutOpen(false); }}
        className={`popup-overlay ios ${isCheckoutOpen ? 'show' : ''}`}
        aria-hidden={!isCheckoutOpen}
      >
        <div className="ios-card cart-card" style={{ width: 'min(480px, calc(100% - 24px))' }}>
          <button 
            type="button" 
            className="view-close cart-close" 
            onClick={() => setIsCheckoutOpen(false)} 
            aria-label="Close checkout"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <div className="modal-header">
            <h2>Detail Pengiriman</h2>
          </div>

          <form onSubmit={handleCheckoutSubmit} className="checkout-form">
            <div>
              <label htmlFor="shippingAddress">Alamat Pengiriman</label>
              <textarea 
                id="shippingAddress"
                className="checkout-textarea"
                placeholder="Masukkan alamat pengiriman lengkap..."
                required
                value={checkoutForm.address}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="courierSelect">Kurir Pengiriman</label>
              <select 
                id="courierSelect"
                className="checkout-select"
                required
                value={checkoutForm.courier}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, courier: e.target.value })}
              >
                <option value="JNE">JNE Express</option>
                <option value="GoSend">GoSend (Instant/SameDay)</option>
                <option value="GrabExpress">GrabExpress</option>
              </select>
            </div>

            <div>
              <label htmlFor="paymentMethodSelect">Metode Pembayaran</label>
              <select 
                id="paymentMethodSelect"
                className="checkout-select"
                required
                value={checkoutForm.paymentMethod}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, paymentMethod: e.target.value })}
              >
                <option value="Bank Transfer">Bank Transfer (Virtual Account)</option>
                <option value="GoPay">GoPay</option>
                <option value="OVO">OVO</option>
                <option value="Cash on Delivery">Cash on Delivery (COD)</option>
              </select>
            </div>

            <div style={{ marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
              <div className="cart-summary" style={{ marginBottom: '15px' }}>
                <span>Total Pembayaran:</span>
                <strong>{formatIDR(cart.total)}</strong>
              </div>
              <button type="submit" className="cart-checkout-btn">
                Bayar Sekarang
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* CHECKOUT SUCCESS MODAL */}
      {successCheckoutData && (
        <div 
          className="popup-overlay ios show"
          onClick={() => setSuccessCheckoutData(null)}
        >
          <div className="ios-card cart-card success-alert" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <h2 className="success-title">Checkout Berhasil!</h2>
            <p className="success-desc">
              Pesanan Anda sebesar <strong>{formatIDR(successCheckoutData.total)}</strong> telah berhasil dibuat menggunakan <strong>{successCheckoutData.payment_method}</strong> ({successCheckoutData.courier}).
            </p>
            <div style={{ background: '#fafafa', padding: '12px', borderRadius: '12px', textAlign: 'left', marginBottom: '20px', fontSize: '13px', border: '1px solid #eaeaea' }}>
              <div style={{ marginBottom: '4px' }}><strong>Order ID:</strong> #{successCheckoutData.id}</div>
              <div><strong>Alamat:</strong> {successCheckoutData.address}</div>
            </div>
            <button 
              type="button" 
              className="success-btn" 
              onClick={() => setSuccessCheckoutData(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* PROFILE & ORDER HISTORY MODAL */}
      <div 
        ref={profileRef}
        onClick={(e) => { if (e.target === profileRef.current) setIsProfileOpen(false); }}
        className={`popup-overlay ios ${isProfileOpen ? 'show' : ''}`}
        aria-hidden={!isProfileOpen}
      >
        <div className="ios-card wide-card">
          <button 
            type="button" 
            className="view-close" 
            onClick={() => setIsProfileOpen(false)} 
            aria-label="Close profile"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <div className="modal-header">
            <h2>Profil & Riwayat Transaksi</h2>
          </div>

          {user && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ background: '#fdfdfd', border: '1px solid #eaeaea', borderRadius: '16px', padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '800' }}>{user.name}</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>{user.email}</p>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '10px' }}>Riwayat Transaksi</h3>
                <div className="order-list" style={{ maxHeight: '350px', overflowY: 'auto', paddingRight: '4px' }}>
                  {orders.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '30px 10px', color: '#888', fontSize: '14px' }}>
                      <i className="fa-solid fa-receipt" style={{ fontSize: '32px', marginBottom: '8px', color: '#ccc' }}></i>
                      <div>Belum ada riwayat transaksi.</div>
                    </div>
                  ) : (
                    [...orders].reverse().map((order) => (
                      <div className="order-card" key={order.id}>
                        <div className="order-card-header">
                          <span>Order ID: #{order.id}</span>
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
                          <div><strong>Kurir:</strong> {order.courier}</div>
                          <div><strong>Pembayaran:</strong> {order.payment_method}</div>
                          <div><strong>Alamat:</strong> {order.address}</div>
                        </div>
                        <div className="order-card-footer">
                          <span>Status: <strong style={{ color: 'var(--green)' }}>{order.status}</strong></span>
                          <span>Total: <strong>{formatIDR(order.total)}</strong></span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FLYING CART ITEMS */}
      {flyingItems.map(item => (
        <FlyingItem
          key={item.id}
          item={item}
          onComplete={() => handleComplete(item.id)}
        />
      ))}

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
