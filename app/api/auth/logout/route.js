const { NextResponse } = require('next/server');
const auth = require('@/lib/auth');

export async function POST() {
  try {
    auth.deleteSessionCookie();
    return NextResponse.json({ message: 'Logout berhasil' });
  } catch (error) {
    console.error("API Error in Route /api/auth/logout:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
