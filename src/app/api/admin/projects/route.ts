import { NextRequest, NextResponse } from 'next/server';
import { getProjects, saveProject, deleteProject } from '@/lib/storage';
import { verifyAdminSession } from '@/lib/auth';
import { ProjectItem } from '@/data/siteData';

// 1. GET: Fetch all projects
export async function GET() {
  try {
    const projects = getProjects();
    return NextResponse.json({ success: true, projects });
  } catch (err) {
    console.error('Error fetching projects:', err);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

// 2. POST: Create a new project
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: ProjectItem = await req.json();

    if (!body.title || !body.solution) {
      return NextResponse.json({ error: 'Title and solution details are required' }, { status: 400 });
    }

    const slug = body.slug?.trim() || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newProject: ProjectItem = {
      ...body,
      slug,
      servicesProvided: body.servicesProvided || ['Custom Engineering'],
      techStack: body.techStack || ['Next.js', 'React', 'Node.js'],
      features: body.features || [],
      statusBadge: body.statusBadge || 'Live Production Platform',
    };

    saveProject(newProject);
    return NextResponse.json({ success: true, project: newProject });
  } catch (err) {
    console.error('Error creating project:', err);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

// 3. PUT: Update an existing project
export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: ProjectItem = await req.json();
    if (!body.slug) {
      return NextResponse.json({ error: 'Project slug is required' }, { status: 400 });
    }

    const updated = saveProject(body);
    return NextResponse.json({ success: true, project: updated });
  } catch (err) {
    console.error('Error updating project:', err);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

// 4. DELETE: Delete a project
export async function DELETE(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    const deleted = deleteProject(slug);
    return NextResponse.json({ success: deleted });
  } catch (err) {
    console.error('Error deleting project:', err);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
