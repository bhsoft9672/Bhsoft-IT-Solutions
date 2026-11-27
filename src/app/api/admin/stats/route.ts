import { NextRequest, NextResponse } from 'next/server';
import { getLeads, getBlogs, getProjects } from '@/lib/storage';
import { verifyAdminSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const leads = getLeads();
    const blogs = getBlogs();
    const projects = getProjects();

    const todayStr = new Date().toISOString().slice(0, 10);
    const newToday = leads.filter((l) => l.timestamp && l.timestamp.slice(0, 10) === todayStr).length;
    const newStatusCount = leads.filter((l) => l.status === 'New').length;
    const contactedCount = leads.filter((l) => l.status === 'Contacted').length;
    const inProgressCount = leads.filter((l) => l.status === 'In Progress').length;
    const closedCount = leads.filter((l) => l.status === 'Closed').length;

    return NextResponse.json({
      success: true,
      stats: {
        totalLeads: leads.length,
        newToday,
        pendingReview: newStatusCount,
        contacted: contactedCount,
        inProgress: inProgressCount,
        closed: closedCount,
        totalBlogs: blogs.length,
        totalProjects: projects.length,
      },
      recentLeads: leads.slice(0, 5),
    });
  } catch (err) {
    console.error('Error fetching admin stats:', err);
    return NextResponse.json({ error: 'Failed to fetch statistics' }, { status: 500 });
  }
}
