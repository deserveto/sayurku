const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export async function GET() {
  try {
    const products = await db.getProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error("API Error in Route /api/products:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat mengambil produk' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'seller' && user.role !== 'admin') {
      return NextResponse.json(
        { message: 'Forbidden: Hanya seller atau admin yang dapat membuat produk' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { name, price, oldPrice, category, image, description } = body;

    // Validation
    const errors = [];
    if (!name || typeof name !== 'string' || name.trim() === '') {
      errors.push('Nama produk harus diisi');
    }
    if (price === undefined || isNaN(Number(price)) || Number(price) <= 0) {
      errors.push('Harga produk harus berupa angka positif');
    }
    if (oldPrice !== undefined && oldPrice !== null && oldPrice !== '' && (isNaN(Number(oldPrice)) || Number(oldPrice) < 0)) {
      errors.push('Harga lama harus berupa angka positif');
    }
    const validCategories = ['fruit', 'vegetable', 'meat-fish'];
    if (!category || !validCategories.includes(category)) {
      errors.push('Kategori tidak valid (harus fruit, vegetable, atau meat-fish)');
    }
    if (!image || typeof image !== 'string' || image.trim() === '') {
      errors.push('URL gambar produk harus diisi');
    }
    if (!description || typeof description !== 'string' || description.trim() === '') {
      errors.push('Deskripsi produk harus diisi');
    }

    if (errors.length > 0) {
      return NextResponse.json({ message: 'Validasi gagal', errors }, { status: 400 });
    }

    const newProduct = await db.addProduct({
      name: name.trim(),
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : undefined,
      category,
      image: image.trim(),
      description: description.trim(),
      seller_id: user.id
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error("API Error in Route /api/products:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat menambahkan produk' },
      { status: 500 }
    );
  }
}
