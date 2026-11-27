import { NextRequest, NextResponse } from 'next/server';
import { getLeads, addLead, updateLeadStatus, deleteLead, LeadItem } from '@/lib/storage';
import { sendLeadNotificationEmail } from '@/lib/email';
import { verifyAdminSession } from '@/lib/auth';

interface LeadPayload {
  name: string;
  business?: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  message: string;
  source?: string;
}

// 1. POST: Public Lead / Contact Form / Chatbot Submission
export async function POST(req: NextRequest) {
  try {
    const body: LeadPayload = await req.json();

    // Basic Validation
    if (!body.name || !body.phone) {
      return NextResponse.json(
        { error: 'Please provide at least your Name and Phone / WhatsApp number.' },
        { status: 400 }
      );
    }

    const leadEmail = (body.email || `${body.phone.replace(/[^0-9]/g, '')}@lead.bhsoft.solutions`).trim().toLowerCase();

    // Add to persistent storage
    const newLead = addLead({
      name: body.name.trim().slice(0, 100),
      business: (body.business || '').trim().slice(0, 120),
      email: leadEmail.slice(0, 100),
      phone: body.phone.trim().slice(0, 40),
      service: (body.service || 'General Inquiry').trim(),
      budget: (body.budget || 'Unspecified').trim(),
      message: (body.message || 'Consultation request submitted from website.').trim().slice(0, 2500),
      source: body.source || 'Website Form',
      status: 'New',
    });

    // Send email alert asynchronously without blocking client
    sendLeadNotificationEmail(newLead)
      .then((res) => {
        if (res.success) {
          updateLeadStatus(newLead.id, newLead.status);
        }
      })
      .catch((err) => console.error('Email dispatch error:', err));

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully. BHSOFT engineering team will contact you shortly.',
      leadId: newLead.id,
    });
  } catch (err: unknown) {
    console.error('Lead submission error:', err);
    return NextResponse.json(
      { error: 'Internal server error while processing inquiry.' },
      { status: 500 }
    );
  }
}

// 2. GET: Retrieve Leads (with optional search & status filter)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search')?.toLowerCase() || '';

    let leads = getLeads();

    if (status && status !== 'all') {
      leads = leads.filter((l) => l.status.toLowerCase() === status.toLowerCase());
    }

    if (search) {
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(search) ||
          l.phone.toLowerCase().includes(search) ||
          l.email.toLowerCase().includes(search) ||
          l.service.toLowerCase().includes(search) ||
          (l.business && l.business.toLowerCase().includes(search)) ||
          l.message.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({
      success: true,
      total: leads.length,
      leads,
    });
  } catch (err) {
    console.error('Error fetching leads:', err);
    return NextResponse.json({ error: 'Failed to retrieve leads' }, { status: 500 });
  }
}

// 3. PATCH: Update Lead Status or Notes
export async function PATCH(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization')?.replace('Bearer ', '') || '';
    if (!verifyAdminSession(authHeader)) {
      return NextResponse.json({ error: 'Unauthorized admin session' }, { status: 401 });
    }

    const body = await req.json();
    const { id, status, notes } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Lead id and status are required' }, { status: 400 });
    }

    const updated = updateLeadStatus(id, status as LeadItem['status'], notes);
    if (!updated) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (err) {
    console.error('Error updating lead:', err);
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 });
  }
}

// 4. DELETE: Delete a Lead
export async function DELETE(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization')?.replace('Bearer ', '') || '';
    if (!verifyAdminSession(authHeader)) {
      return NextResponse.json({ error: 'Unauthorized admin session' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Lead id is required' }, { status: 400 });
    }

    const deleted = deleteLead(id);
    return NextResponse.json({ success: deleted });
  } catch (err) {
    console.error('Error deleting lead:', err);
    return NextResponse.json({ error: 'Failed to delete lead' }, { status: 500 });
  }
}
