import { NextRequest, NextResponse } from 'next/server';
import { sendTestEmail } from '@/lib/email';
import { verifyAdminSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { toEmail } = await req.json();

    if (!toEmail) {
      return NextResponse.json({ error: 'Recipient email address is required' }, { status: 400 });
    }

    const result = await sendTestEmail(toEmail);
    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: result.message });
  } catch (err) {
    console.error('Test email error:', err);
    return NextResponse.json({ error: 'Failed to send test email' }, { status: 500 });
  }
}
