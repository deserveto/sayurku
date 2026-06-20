const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const user = auth.getSessionUser();
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { address, payment_method, courier } = body;

    if (!address || typeof address !== 'string' || address.trim() === '') {
      return NextResponse.json({ message: 'Alamat pengiriman harus diisi' }, { status: 400 });
    }
    if (!payment_method || typeof payment_method !== 'string' || payment_method.trim() === '') {
      return NextResponse.json({ message: 'Metode pembayaran harus dipilih' }, { status: 400 });
    }
    if (!courier || typeof courier !== 'string' || courier.trim() === '') {
      return NextResponse.json({ message: 'Kurir pengiriman harus dipilih' }, { status: 400 });
    }

    const items = await db.getCartItems(user.id);
    if (items.length === 0) {
      return NextResponse.json(
        { message: 'Keranjang masih kosong' },
        { status: 422 }
      );
    }

    const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);
    const order = await db.createOrder(user.id, items, total, address, payment_method, courier);

    return NextResponse.json({
      message: 'Checkout berhasil',
      order
    });
  } catch (error) {
    console.error("API Error in Route /api/cart/checkout:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
