const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

async function handleUpdate(request, id) {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'seller' && user.role !== 'admin') {
      return NextResponse.json(
        { message: 'Forbidden: Hanya seller atau admin yang dapat mengubah produk' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { name, price, oldPrice, category, image, description } = body;

    // Check if product exists first
    const products = await db.getProducts();
    const product = products.find(p => String(p.id) === String(id));
    if (!product) {
      return NextResponse.json(
        { message: 'Produk tidak ditemukan' },
        { status: 404 }
      );
    }

    // Sellers should only be able to modify products they own
    if (user.role === 'seller' && String(product.seller_id) !== String(user.id)) {
      return NextResponse.json(
        { message: 'Forbidden: Anda hanya dapat mengubah produk milik sendiri' },
        { status: 403 }
      );
    }

    // Validation
    const errors = [];
    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
      errors.push('Nama produk tidak boleh kosong');
    }
    if (price !== undefined && (isNaN(Number(price)) || Number(price) <= 0)) {
      errors.push('Harga produk harus berupa angka positif');
    }
    if (oldPrice !== undefined && oldPrice !== null && oldPrice !== '') {
      if (isNaN(Number(oldPrice)) || Number(oldPrice) < 0) {
        errors.push('Harga lama harus berupa angka positif');
      }
    }
    if (category !== undefined) {
      const validCategories = ['fruit', 'vegetable', 'meat-fish'];
      if (!validCategories.includes(category)) {
        errors.push('Kategori tidak valid (harus fruit, vegetable, atau meat-fish)');
      }
    }
    if (image !== undefined && (typeof image !== 'string' || image.trim() === '')) {
      errors.push('URL gambar produk tidak boleh kosong');
    }
    if (description !== undefined && (typeof description !== 'string' || description.trim() === '')) {
      errors.push('Deskripsi produk tidak boleh kosong');
    }

    if (errors.length > 0) {
      return NextResponse.json({ message: 'Validasi gagal', errors }, { status: 400 });
    }

    // Update product
    const updatedProduct = await db.updateProduct(id, {
      name: name !== undefined ? name.trim() : undefined,
      price: price !== undefined ? Number(price) : undefined,
      oldPrice: oldPrice !== undefined ? (oldPrice ? Number(oldPrice) : null) : undefined,
      category,
      image: image !== undefined ? image.trim() : undefined,
      description: description !== undefined ? description.trim() : undefined
    });

    return NextResponse.json({
      message: 'Produk berhasil diperbarui',
      product: updatedProduct
    });
  } catch (error) {
    console.error("API Error in Route /api/products/[id]:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat memperbarui produk' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const { id } = params;
  return handleUpdate(request, id);
}

export async function PATCH(request, { params }) {
  const { id } = params;
  return handleUpdate(request, id);
}

export async function DELETE(request, { params }) {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'seller' && user.role !== 'admin') {
      return NextResponse.json(
        { message: 'Forbidden: Hanya seller atau admin yang dapat menghapus produk' },
        { status: 403 }
      );
    }

    const { id } = params;

    // Check if product exists first
    const products = await db.getProducts();
    const product = products.find(p => String(p.id) === String(id));
    if (!product) {
      return NextResponse.json(
        { message: 'Produk tidak ditemukan' },
        { status: 404 }
      );
    }

    // Sellers should only be able to delete products they own
    if (user.role === 'seller' && String(product.seller_id) !== String(user.id)) {
      return NextResponse.json(
        { message: 'Forbidden: Anda hanya dapat menghapus produk milik sendiri' },
        { status: 403 }
      );
    }

    const success = await db.deleteProduct(id);
    if (!success) {
      return NextResponse.json(
        { message: 'Produk tidak ditemukan' },
        { status: 404 }
      );
    }
    return NextResponse.json({
      message: 'Produk berhasil dihapus'
    });
  } catch (error) {
    console.error("API Error in Route /api/products/[id]:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat menghapus produk' },
      { status: 500 }
    );
  }
}
