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

    if (user.role === 'seller') {
      const allOrders = await db.getAllOrders();
      const products = await db.getProducts();
      const sellerOrders = allOrders.filter(order => 
        order.items.some(item => {
          // match by product name or product_key (contains product name)
          const product = products.find(p => 
            p.name.toLowerCase() === item.product_name.toLowerCase()
          );
          return product && String(product.seller_id) === String(user.id);
        })
      );
      return NextResponse.json(sellerOrders);
    }

    const orders = await db.getOrders(user.id);
    return NextResponse.json(orders);
  } catch (error) {
    console.error("API Error in Route /api/orders:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat mengambil pesanan' },
      { status: 500 }
    );
  }
}
