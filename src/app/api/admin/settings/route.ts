import { NextRequest, NextResponse } from 'next/server';
import { getSiteSettings, updateSiteSettings } from '@/lib/storage';
import { verifyAdminSession } from '@/lib/auth';

// 1. GET: Fetch settings (publicly accessible for hydration)
export async function GET() {
  try {
    const settings = getSiteSettings();
    // Do not leak SMTP password in public response
    const sanitized = {
      ...settings,
      smtp: {
        ...settings.smtp,
        pass: settings.smtp.pass ? '••••••••' : '',
      },
    };
    return NextResponse.json({ success: true, settings: sanitized });
  } catch (err) {
    console.error('Error fetching settings:', err);
    return NextResponse.json({ error: 'Failed to read settings' }, { status: 500 });
  }
}

// 2. PUT: Update settings (admin authenticated)
export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    // If SMTP pass is masked placeholder, keep existing password
    const current = getSiteSettings();
    if (body.smtp && body.smtp.pass === '••••••••') {
      body.smtp.pass = current.smtp.pass;
    }

    const updated = updateSiteSettings(body);
    return NextResponse.json({ success: true, settings: updated });
  } catch (err) {
    console.error('Error updating settings:', err);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
