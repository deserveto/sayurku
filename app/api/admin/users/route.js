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

    const users = await db.getUsers();
    return NextResponse.json(users);
  } catch (error) {
    console.error("API Error in Route /api/admin/users:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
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
    const { id, role } = body;

    if (!id) {
      return NextResponse.json({ message: 'ID pengguna wajib diisi' }, { status: 400 });
    }

    const allowedRoles = ['buyer', 'seller', 'admin'];
    if (!role || !allowedRoles.includes(role)) {
      return NextResponse.json({ message: 'Role tidak valid' }, { status: 400 });
    }

    const updatedUser = await db.updateUserRole(id, role);
    if (!updatedUser) {
      return NextResponse.json({ message: 'Pengguna tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Role pengguna berhasil diperbarui',
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role
      }
    });
  } catch (error) {
    console.error("API Error in Route /api/admin/users:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const requester = auth.getSessionUser();
    if (!requester) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    if (requester.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden: Admin access only' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    let id = searchParams.get('id');

    if (!id) {
      try {
        const body = await request.json();
        id = body.id;
      } catch (e) {
        // ignore
      }
    }

    if (!id) {
      return NextResponse.json({ message: 'ID pengguna wajib diisi' }, { status: 400 });
    }

    const success = await db.deleteUser(id);
    if (!success) {
      return NextResponse.json({ message: 'Pengguna tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Pengguna berhasil dihapus' });
  } catch (error) {
    console.error("API Error in Route /api/admin/users:", error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
