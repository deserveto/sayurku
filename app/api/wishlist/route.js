const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const items = await db.getWishlistItems(user.id);
    return NextResponse.json(items);
  } catch (error) {
    console.error("API Error in Route /api/wishlist:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat mengambil wishlist' },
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

    const body = await request.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json(
        { message: 'ID produk tidak boleh kosong' },
        { status: 400 }
      );
    }

    try {
      const result = await db.toggleWishlistItem(user.id, productId);
      const message = result.status === 'added' 
        ? 'Produk berhasil ditambahkan ke wishlist' 
        : 'Produk berhasil dihapus dari wishlist';
      return NextResponse.json({
        message,
        ...result
      });
    } catch (err) {
      if (err.message === 'Product not found') {
        return NextResponse.json(
          { message: 'Produk tidak ditemukan' },
          { status: 404 }
        );
      }
      throw err;
    }
  } catch (error) {
    console.error("API Error in Route /api/wishlist:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat memperbarui wishlist' },
      { status: 500 }
    );
  }
}
