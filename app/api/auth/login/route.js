const { NextResponse } = require('next/server');
const db = require('@/lib/db');
const auth = require('@/lib/auth');

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email dan password wajib diisi' },
        { status: 400 }
      );
    }

    const user = await db.findUserByEmail(email);
    if (!user || !db.verifyPassword(password, user.password)) {
      return NextResponse.json(
        { message: 'Email atau password salah' },
        { status: 422 }
      );
    }

    auth.setSessionCookie(user);

    return NextResponse.json({
      message: 'Login berhasil',
      user: { id: user.id, name: user.name, email: user.email, role: user.role || 'buyer' }
    });
  } catch (error) {
    console.error("API Error in Route /api/auth/login:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
