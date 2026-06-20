const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const { qty } = await request.json();

    if (qty === undefined || isNaN(qty) || qty < 1) {
      return NextResponse.json(
        { message: 'Jumlah qty tidak valid' },
        { status: 400 }
      );
    }

    const success = await db.updateCartItemQty(user.id, id, qty);
    if (!success) {
      return NextResponse.json(
        { message: 'Item tidak ditemukan atau bukan milik Anda' },
        { status: 404 }
      );
    }

    const items = await db.getCartItems(user.id);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);

    return NextResponse.json({
      message: 'Keranjang diperbarui',
      items,
      count,
      total
    });
  } catch (error) {
    console.error("API Error in Route /api/cart/items/[id]:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const success = await db.removeCartItem(user.id, id);
    if (!success) {
      return NextResponse.json(
        { message: 'Item tidak ditemukan atau bukan milik Anda' },
        { status: 404 }
      );
    }

    const items = await db.getCartItems(user.id);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);

    return NextResponse.json({
      message: 'Produk dihapus dari keranjang',
      items,
      count,
      total
    });
  } catch (error) {
    console.error("API Error in Route /api/cart/items/[id]:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
