const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const requester = auth.getSessionUser();
    if (!requester) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    if (requester.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden: Admin access only' }, { status: 403 });
    }

    const orders = await db.getAllOrders();
    return NextResponse.json(orders);
  } catch (error) {
    console.error("API Error in Route /api/admin/orders:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat mengambil semua pesanan' },
      { status: 500 }
    );
  }
}
