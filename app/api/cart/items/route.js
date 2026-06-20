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

    const items = await db.getCartItems(user.id);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);

    return NextResponse.json({
      items,
      count,
      total
    });
  } catch (error) {
    console.error("API Error in Route /api/cart/items:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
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

    const data = await request.json();
    if (!data.product_name || !data.price) {
      return NextResponse.json(
        { message: 'Nama produk dan harga wajib diisi' },
        { status: 400 }
      );
    }

    await db.addCartItem(user.id, data);

    const items = await db.getCartItems(user.id);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);

    return NextResponse.json({
      message: 'Produk ditambahkan ke keranjang',
      items,
      count,
      total
    });
  } catch (error) {
    console.error("API Error in Route /api/cart/items:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
