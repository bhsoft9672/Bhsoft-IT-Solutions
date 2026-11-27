import { NextRequest, NextResponse } from 'next/server';
import { 
  verifyAdminPassword, 
  createAdminSession, 
  verifyAdminSession, 
  removeAdminSession, 
  updateAdminCredentials 
} from '@/lib/auth';

// 1. POST: Login
export async function POST(req: NextRequest) {
  try {
    let username = 'admin';
    let password = '';

    try {
      const body = await req.json();
      if (body) {
        username = body.username || 'admin';
        password = body.password || '';
      }
    } catch {
      // Body may not be valid JSON
    }

    if (!password) {
      return NextResponse.json({ error: 'Password is required' }, { status: 400 });
    }

    const isValid = verifyAdminPassword(password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
    }

    const sessionToken = createAdminSession();

    const response = NextResponse.json({
      success: true,
      token: sessionToken,
      username: username || 'admin',
    });

    // Set HTTP-only cookie for web safety
    try {
      response.cookies.set('bhsoft_admin_session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60,
        path: '/',
      });
    } catch (cookieErr) {
      console.warn('Could not set admin cookie:', cookieErr);
    }

    return response;
  } catch (err: any) {
    console.error('Admin login error:', err);
    return NextResponse.json({ 
      error: 'Login process failed',
      details: err?.message || String(err)
    }, { status: 500 });
  }
}

// 2. GET: Verify active session
export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    const isValid = verifyAdminSession(token);

    if (!isValid) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({ authenticated: true, username: 'admin' });
  } catch (err) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

// 3. PUT: Change Password
export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { currentPassword, newPassword, newUsername } = await req.json();

    if (!verifyAdminPassword(currentPassword)) {
      return NextResponse.json({ error: 'Current password incorrect' }, { status: 400 });
    }

    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json({ error: 'New password must be at least 6 characters' }, { status: 400 });
    }

    updateAdminCredentials(newPassword, newUsername);
    return NextResponse.json({ success: true, message: 'Admin credentials updated successfully' });
  } catch (err) {
    console.error('Password change error:', err);
    return NextResponse.json({ error: 'Failed to update credentials' }, { status: 500 });
  }
}

// 4. DELETE: Logout
export async function DELETE(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (token) {
      removeAdminSession(token);
    }

    const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
    response.cookies.delete('bhsoft_admin_session');
    return response;
  } catch (err) {
    return NextResponse.json({ success: true });
  }
}
