const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await db.getSettings();
    return NextResponse.json(settings);
  } catch (error) {
    console.error("API Error in Route /api/settings:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat mengambil pengaturan' },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const requester = auth.getSessionUser();
    if (!requester) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    if (requester.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden: Admin access only' }, { status: 403 });
    }

    const body = await request.json();
    const { flash_sale_end, promo_sale_end } = body;

    // Optional validation
    if (flash_sale_end && isNaN(Date.parse(flash_sale_end))) {
      return NextResponse.json({ message: 'Format tanggal flash_sale_end tidak valid' }, { status: 400 });
    }
    if (promo_sale_end && isNaN(Date.parse(promo_sale_end))) {
      return NextResponse.json({ message: 'Format tanggal promo_sale_end tidak valid' }, { status: 400 });
    }

    const updatedSettings = await db.updateSettings({ flash_sale_end, promo_sale_end });
    return NextResponse.json({
      message: 'Pengaturan berhasil diperbarui',
      settings: updatedSettings
    });
  } catch (error) {
    console.error("API Error in Route /api/settings:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server saat memperbarui pengaturan' },
      { status: 500 }
    );
  }
}
