const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { kv } = require('@vercel/kv');

const DB_PATH = path.join(process.cwd(), 'database', 'db.json');
const IS_KV = !!process.env.KV_REST_API_URL;

// Ensure db directory and file exist
function initDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const flash_sale_end = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
    const promo_sale_end = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    fs.writeFileSync(DB_PATH, JSON.stringify({
      users: [],
      cart_items: [],
      wishlist_items: [],
      orders: [],
      products: [],
      settings: {
        flash_sale_end,
        promo_sale_end
      }
    }, null, 2));
  }
}

const rawDefaultProducts = [
  {
    id: 1,
    name: "Ayam Utuh Negri",
    price: 45000,
    oldPrice: 53000,
    category: "meat-fish",
    image: "https://i.pinimg.com/736x/6a/16/68/6a16689a0ccd7a3377bab677627f5215.jpg",
    description: "Ayam Utuh Negri segar berkualitas premium, dipotong higienis, bersih dan bebas bahan pengawet. Sangat cocok untuk hidangan panggangan maupun sup keluarga."
  },
  {
    id: 2,
    name: "Anggur Hijau 500g",
    price: 60000,
    oldPrice: 71000,
    category: "fruit",
    image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/101/MTA-109622764/no-brand_anggur-shine-muscat-450gr_full01.jpg",
    description: "Anggur hijau Shine Muscat manis tanpa biji dengan tekstur renyah dan berair. Dipetik langsung dari kebun terbaik untuk menjaga kesegaran buah."
  },
  {
    id: 3,
    name: "Wortel Organik 500g",
    price: 39000,
    oldPrice: 46000,
    category: "vegetable",
    image: "https://i.pinimg.com/736x/4a/cc/5f/4acc5f804f89cd17ef7efe9d87c2e37b.jpg",
    description: "Wortel organik bebas pestisida, kaya akan vitamin A dan antioksidan. Segar dan manis alami, ideal untuk jus sehat maupun pelengkap masakan."
  },
  {
    id: 4,
    name: "Brokoli Segar 500g",
    price: 20000,
    oldPrice: 24000,
    category: "vegetable",
    image: "https://solvent-production.s3.amazonaws.com/media/images/products/2021/11/DSC_0231.JPG",
    description: "Brokoli hijau segar pilihan yang kaya akan serat and nutrisi penting. Sangat baik untuk mendukung kesehatan pencernaan dan daya tahan tubuh."
  },
  {
    id: 5,
    name: "Bayem Ungu 500g",
    price: 12000,
    oldPrice: 24000,
    category: "vegetable",
    image: "https://i.pinimg.com/1200x/ae/0a/f7/ae0af76977e2e220170d52ea4e508afd.jpg",
    description: "Bayam ungu segar kaya zat besi dan serat. Memberikan warna masakan yang menarik dan kandungan gizi tinggi bagi pertumbuhan anak."
  },
  {
    id: 6,
    name: "Timun Jepang 700gr",
    price: 13000,
    category: "vegetable",
    image: "https://i.pinimg.com/736x/42/36/79/423679d25ddeca44934051ea5004e945.jpg",
    description: "Timun Jepang (Kyuri) segar dengan kulit hijau gelap, renyah dan memiliki sedikit biji. Pilihan terbaik untuk salad dan masakan Jepang."
  },
  {
    id: 7,
    name: "Paru Sapi 500Gr",
    price: 55000,
    category: "meat-fish",
    image: "https://down-id.img.susercontent.com/file/id-11134207-7r98v-ltp4kqt179yb23",
    description: "Paru sapi segar pilihan, dibersihkan dengan baik dan siap diolah menjadi masakan paru goreng ketumbar atau balado yang gurih."
  },
  {
    id: 8,
    name: "Selada Hijau",
    price: 9000,
    category: "vegetable",
    image: "https://img.freepik.com/premium-photo/fresh-green-lettuce-isolated-white-background_183587-275.jpg",
    description: "Daun selada hijau segar renyah. Sangat baik sebagai lalapan sehat, isian burger, sandwhich, atau bahan utama salad sayur segar."
  },
  {
    id: 9,
    name: "Kiwi Segar 454g",
    price: 34500,
    category: "fruit",
    image: "https://www.pngitem.com/pimgs/m/297-2972590_kiwifruit-packaging-zespri-hd-png-download.png",
    description: "Buah kiwi Zespri pilihan dengan rasa manis-asam segar berlimpah vitamin C. Cocok dikonsumsi langsung atau pelengkap dessert."
  },
  {
    id: 10,
    name: "Bawang Merah 500Gr",
    price: 23780,
    category: "vegetable",
    image: "https://cf.shopee.co.id/file/3d1fd2186e7306fb2b22bb73fb5ca19e",
    description: "Bawang merah lokal berkualitas, padat, beraroma kuat dan segar. Bumbu dasar wajib untuk melezatkan aneka masakan Nusantara."
  },
  {
    id: 11,
    name: "Jagung",
    price: 10000,
    category: "vegetable",
    image: "https://img.freepik.com/premium-photo/fresh-corn-isolated-white-background_252965-1183.jpg",
    description: "Jagung manis segar berkualitas tinggi. Butiran jagung yang renyah dan manis alami, cocok untuk jagung bakar atau sop hangat."
  },
  {
    id: 12,
    name: "Cabai Merah",
    price: 26378,
    category: "vegetable",
    image: "https://vasifood.com.vn/wp-content/uploads/2021/03/5-1.jpg",
    description: "Cabai merah segar pilihan dengan tingkat kepedasan seimbang. Menghasilkan warna merah alami dan cita rasa pedas nikmat pada sambal Anda."
  },
  {
    id: 13,
    name: "Daun Mint",
    price: 10000,
    oldPrice: 15000,
    category: "vegetable",
    image: "https://i.pinimg.com/1200x/f1/b5/ea/f1b5ea6868bac67daf59673933a529ae.jpg",
    description: "Daun mint segar dengan aroma dingin menyegarkan. Sempurna untuk minuman segar (mojito), teh herbal hangat, atau hiasan hidangan pencuci mulut."
  },
  {
    id: 14,
    name: "Daging Kambing 1Kg",
    price: 48970,
    category: "meat-fish",
    image: "https://images.tokopedia.net/img/cache/200-square/VqbcmM/2023/1/8/02f7d67a-d4d8-4c10-a614-e379b84b61f1.jpg",
    description: "Daging kambing lokal segar pilihan dengan tekstur empuk. Cocok diolah menjadi sate madura, gulai kambing, sup hangat, atau tongseng gurih."
  }
];
const defaultProducts = rawDefaultProducts.map(p => ({ ...p, seller_id: 1002 }));

async function readDb() {
  if (!IS_KV) {
    initDb();
  }
  
  let db = null;
  try {
    if (IS_KV) {
      db = await kv.get('sayurku_db');
    } else {
      const data = await fs.promises.readFile(DB_PATH, 'utf8');
      db = JSON.parse(data);
    }
  } catch (error) {
    db = null;
  }

  if (!db) {
    const defaultUsers = [
      { id: 1001, name: 'SayurKu Admin', email: 'admin@sayurku.com', password: hashPassword('adminpass'), role: 'admin', created_at: new Date().toISOString() },
      { id: 1002, name: 'Fresh Organic Seller', email: 'seller@sayurku.com', password: hashPassword('sellerpass'), role: 'seller', created_at: new Date().toISOString() },
      { id: 1003, name: 'Regular Buyer', email: 'buyer@sayurku.com', password: hashPassword('buyerpass'), role: 'buyer', created_at: new Date().toISOString() }
    ];
    db = {
      users: defaultUsers,
      cart_items: [],
      wishlist_items: [],
      orders: [],
      products: defaultProducts,
      settings: {
        flash_sale_end: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        promo_sale_end: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
      }
    };
    await writeDb(db);
    return db;
  }

  let modified = false;
  if (!db.users) { db.users = []; modified = true; }
  if (!db.cart_items) { db.cart_items = []; modified = true; }
  if (!db.wishlist_items) { db.wishlist_items = []; modified = true; }
  if (!db.orders) { db.orders = []; modified = true; }
  if (!db.products) { db.products = []; modified = true; }

  if (!db.settings) {
    const flash_sale_end = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
    const promo_sale_end = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    db.settings = {
      flash_sale_end,
      promo_sale_end
    };
    modified = true;
  }

  // Seed default accounts if not present
  const seedUsers = [
    { id: 1001, email: 'admin@sayurku.com', password: 'adminpass', role: 'admin', name: 'SayurKu Admin' },
    { id: 1002, email: 'seller@sayurku.com', password: 'sellerpass', role: 'seller', name: 'Fresh Organic Seller' },
    { id: 1003, email: 'buyer@sayurku.com', password: 'buyerpass', role: 'buyer', name: 'Regular Buyer' }
  ];
  seedUsers.forEach(u => {
    if (!db.users.some(existing => existing.email.toLowerCase() === u.email.toLowerCase())) {
      db.users.push({
        id: u.id,
        name: u.name,
        email: u.email.toLowerCase(),
        password: hashPassword(u.password),
        role: u.role,
        created_at: new Date().toISOString()
      });
      modified = true;
    }
  });

  // Ensure all users have a role
  db.users.forEach(u => {
    if (!u.role) {
      u.role = 'buyer';
      modified = true;
    }
  });

  if (db.products.length === 0) {
    db.products = defaultProducts;
    modified = true;
  }

  // Ensure all products have a seller_id
  db.products.forEach(p => {
    if (p.seller_id === undefined) {
      p.seller_id = 1002;
      modified = true;
    }
  });

  if (modified) {
    await writeDb(db);
  }
  return db;
}

let writeQueue = Promise.resolve();

async function writeDb(data) {
  if (IS_KV) {
    await kv.set('sayurku_db', data);
  } else {
    return new Promise((resolve, reject) => {
      writeQueue = writeQueue.then(async () => {
        try {
          initDb();
          await fs.promises.writeFile(DB_PATH, JSON.stringify(data, null, 2));
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    });
  }
}

// Password hashing helper using standard Node crypto pbkdf2
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  const [salt, hash] = storedHash.split(':');
  const checkHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return hash === checkHash;
}

// User Operations
async function findUserByEmail(email) {
  const db = await readDb();
  return db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

async function createUser(name, email, password, role = 'buyer') {
  const db = await readDb();
  const newUser = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name,
    email: email.toLowerCase(),
    password: hashPassword(password),
    role: role,
    created_at: new Date().toISOString()
  };
  db.users.push(newUser);
  await writeDb(db);
  return newUser;
}

// Cart Operations
async function getCartItems(userId) {
  const db = await readDb();
  return db.cart_items.filter(item => item.user_id === userId);
}

async function addCartItem(userId, data) {
  const db = await readDb();
  const productKey = data.product_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + data.price;
  
  let item = db.cart_items.find(i => i.user_id === userId && i.product_key === productKey);
  
  if (item) {
    item.qty += Number(data.qty || 1);
  } else {
    item = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      user_id: userId,
      product_key: productKey,
      product_name: data.product_name,
      product_image: data.product_image || null,
      price: Number(data.price),
      qty: Number(data.qty || 1),
      created_at: new Date().toISOString()
    };
    db.cart_items.push(item);
  }
  
  await writeDb(db);
  return item;
}

async function updateCartItemQty(userId, itemId, qty) {
  const db = await readDb();
  const item = db.cart_items.find(i => i.id === Number(itemId) && i.user_id === userId);
  if (item) {
    item.qty = Number(qty);
    await writeDb(db);
    return true;
  }
  return false;
}

async function removeCartItem(userId, itemId) {
  const db = await readDb();
  const initialLength = db.cart_items.length;
  db.cart_items = db.cart_items.filter(i => !(i.id === Number(itemId) && i.user_id === userId));
  if (db.cart_items.length !== initialLength) {
    await writeDb(db);
    return true;
  }
  return false;
}

async function clearCart(userId) {
  const db = await readDb();
  db.cart_items = db.cart_items.filter(i => i.user_id !== userId);
  await writeDb(db);
}

// Dynamic Products Operations
async function getProducts() {
  const db = await readDb();
  return db.products.map(product => {
    const seller = db.users.find(u => String(u.id) === String(product.seller_id));
    return {
      ...product,
      seller_name: seller ? seller.name : 'Unknown Seller'
    };
  });
}

async function addProduct(data) {
  const db = await readDb();
  const newProduct = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: data.name,
    price: Number(data.price),
    oldPrice: data.oldPrice ? Number(data.oldPrice) : undefined,
    category: data.category,
    image: data.image,
    description: data.description,
    seller_id: data.seller_id || null,
    created_at: new Date().toISOString()
  };
  db.products.push(newProduct);
  await writeDb(db);
  const seller = db.users.find(u => String(u.id) === String(newProduct.seller_id));
  return {
    ...newProduct,
    seller_name: seller ? seller.name : 'Unknown Seller'
  };
}

async function updateProduct(id, data) {
  const db = await readDb();
  const index = db.products.findIndex(p => String(p.id) === String(id));
  if (index !== -1) {
    db.products[index] = {
      ...db.products[index],
      name: data.name !== undefined ? data.name : db.products[index].name,
      price: data.price !== undefined ? Number(data.price) : db.products[index].price,
      oldPrice: data.oldPrice !== undefined ? (data.oldPrice ? Number(data.oldPrice) : undefined) : db.products[index].oldPrice,
      category: data.category !== undefined ? data.category : db.products[index].category,
      image: data.image !== undefined ? data.image : db.products[index].image,
      description: data.description !== undefined ? data.description : db.products[index].description,
      updated_at: new Date().toISOString()
    };
    await writeDb(db);
    const updatedProduct = db.products[index];
    const seller = db.users.find(u => String(u.id) === String(updatedProduct.seller_id));
    return {
      ...updatedProduct,
      seller_name: seller ? seller.name : 'Unknown Seller'
    };
  }
  return null;
}

async function deleteProduct(id) {
  const db = await readDb();
  const initialLength = db.products.length;
  db.products = db.products.filter(p => String(p.id) !== String(id));
  if (db.products.length !== initialLength) {
    await writeDb(db);
    return true;
  }
  return false;
}

// Wishlist Operations
async function getWishlistItems(userId) {
  const db = await readDb();
  const products = await getProducts();
  const userWishlist = db.wishlist_items.filter(item => item.user_id === userId);
  return userWishlist.map(item => {
    const product = products.find(p => String(p.id) === String(item.product_id));
    return {
      ...item,
      product: product || null
    };
  });
}

async function toggleWishlistItem(userId, productId) {
  const db = await readDb();
  const existingIndex = db.wishlist_items.findIndex(
    item => item.user_id === userId && String(item.product_id) === String(productId)
  );
  
  if (existingIndex !== -1) {
    db.wishlist_items.splice(existingIndex, 1);
    await writeDb(db);
    return { status: 'removed', productId };
  } else {
    const productExists = db.products.some(p => String(p.id) === String(productId));
    if (!productExists) {
      throw new Error('Product not found');
    }
    
    const newItem = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      user_id: userId,
      product_id: productId,
      created_at: new Date().toISOString()
    };
    db.wishlist_items.push(newItem);
    await writeDb(db);
    return { status: 'added', item: newItem };
  }
}

// Order Operations
async function createOrder(userId, items, total, address, paymentMethod, courier) {
  const db = await readDb();
  const user = db.users.find(u => String(u.id) === String(userId));
  const newOrder = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    user_id: userId,
    user: user ? {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || 'buyer'
    } : null,
    items: items,
    total: Number(total),
    address: address,
    payment_method: paymentMethod,
    courier: courier,
    status: 'Processing',
    created_at: new Date().toISOString()
  };
  db.orders.push(newOrder);
  await writeDb(db);
  
  await clearCart(userId);
  
  return newOrder;
}

async function getOrders(userId) {
  const db = await readDb();
  return db.orders.filter(order => order.user_id === userId);
}

async function getUsers() {
  const db = await readDb();
  return db.users.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role || 'buyer',
    created_at: u.created_at
  }));
}

async function updateUserRole(id, role) {
  const db = await readDb();
  const index = db.users.findIndex(u => String(u.id) === String(id));
  if (index !== -1) {
    db.users[index].role = role;
    await writeDb(db);
    return db.users[index];
  }
  return null;
}

async function deleteUser(id) {
  const db = await readDb();
  const initialLength = db.users.length;
  db.users = db.users.filter(u => String(u.id) !== String(id));
  if (db.users.length !== initialLength) {
    await writeDb(db);
    return true;
  }
  return false;
}

async function getSettings() {
  const db = await readDb();
  return db.settings || {
    flash_sale_end: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    promo_sale_end: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
  };
}

async function updateSettings(data) {
  const db = await readDb();
  db.settings = {
    ...db.settings,
    flash_sale_end: data.flash_sale_end !== undefined ? data.flash_sale_end : db.settings?.flash_sale_end,
    promo_sale_end: data.promo_sale_end !== undefined ? data.promo_sale_end : db.settings?.promo_sale_end
  };
  await writeDb(db);
  return db.settings;
}

async function getAllOrders() {
  const db = await readDb();
  return db.orders;
}

module.exports = {
  findUserByEmail,
  createUser,
  verifyPassword,
  getCartItems,
  addCartItem,
  updateCartItemQty,
  removeCartItem,
  clearCart,
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getWishlistItems,
  toggleWishlistItem,
  createOrder,
  getOrders,
  getUsers,
  updateUserRole,
  deleteUser,
  getAllOrders,
  getSettings,
  updateSettings
};
