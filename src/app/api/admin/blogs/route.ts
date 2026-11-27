import { NextRequest, NextResponse } from 'next/server';
import { getBlogs, saveBlog, deleteBlog } from '@/lib/storage';
import { verifyAdminSession } from '@/lib/auth';
import { BlogPostItem } from '@/data/blogData';

// 1. GET: Fetch all blog articles
export async function GET() {
  try {
    const blogs = getBlogs();
    return NextResponse.json({ success: true, blogs });
  } catch (err) {
    console.error('Error fetching blogs:', err);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

// 2. POST: Create a new blog article
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: BlogPostItem = await req.json();

    if (!body.title || !body.content) {
      return NextResponse.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const slug = body.slug?.trim() || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newPost: BlogPostItem = {
      ...body,
      slug,
      publishDate: body.publishDate || new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      readTime: body.readTime || `${Math.ceil(body.content.split(' ').length / 200)} min read`,
      author: body.author || {
        name: 'BHSOFT Engineering',
        role: 'Technical Team',
        avatar: 'BH',
      },
      tags: body.tags || ['Technology', 'AI', 'Automation'],
      category: body.category || 'AI & Voice Automation',
      categoryColor: body.categoryColor || 'bg-blue-50 text-blue-700 border-blue-200',
    };

    saveBlog(newPost);
    return NextResponse.json({ success: true, blog: newPost });
  } catch (err) {
    console.error('Error creating blog post:', err);
    return NextResponse.json({ error: 'Failed to create blog post' }, { status: 500 });
  }
}

// 3. PUT: Update an existing blog article
export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '') || req.cookies.get('bhsoft_admin_session')?.value || '';
    if (!verifyAdminSession(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: BlogPostItem = await req.json();
    if (!body.slug) {
      return NextResponse.json({ error: 'Blog slug is required' }, { status: 400 });
    }

    const updated = saveBlog(body);
    return NextResponse.json({ success: true, blog: updated });
  } catch (err) {
    console.error('Error updating blog:', err);
    return NextResponse.json({ error: 'Failed to update blog post' }, { status: 500 });
  }
}

// 4. DELETE: Remove blog article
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

    const deleted = deleteBlog(slug);
    return NextResponse.json({ success: deleted });
  } catch (err) {
    console.error('Error deleting blog:', err);
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}
