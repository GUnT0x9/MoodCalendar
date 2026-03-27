import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import DiaryEntry from '@/models/DiaryEntry';
import { encrypt, decrypt } from '@/lib/encryption';
import jwt from 'jsonwebtoken';

// Verify JWT token
function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'moodcalendar-super-secret-key-2024-secure-random-string') as { userId: string; email: string };
    return decoded;
  } catch (error) {
    return null;
  }
}

// Get user ID from request
function getUserId(req: NextRequest): string | null {
  const token = req.cookies.get('token')?.value || req.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) return null;
  
  const decoded = verifyToken(token);
  return decoded?.userId || null;
}

// GET /api/diary/[id] - Get specific diary entry
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const entry = await DiaryEntry.findOne({ 
      _id: params.id, 
      userId 
    }).lean();
    
    if (!entry) {
      return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
    }
    
    // Decrypt content
    const entryData = entry as any;
    const decryptedEntry = {
      ...entryData,
      content: entryData.encryptedContent ? decrypt(entryData.encryptedContent) : entryData.content,
      encryptedContent: undefined
    };
    
    return NextResponse.json({ 
      success: true, 
      entry: decryptedEntry 
    });
    
  } catch (error) {
    console.error('GET diary entry error:', error);
    return NextResponse.json({ error: 'Failed to fetch diary entry' }, { status: 500 });
  }
}

// PUT /api/diary/[id] - Update diary entry
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await req.json();
    const { mood, title, content, tags, isFavorite, isPinned } = body;
    
    // Find existing entry
    const existingEntry = await DiaryEntry.findOne({ _id: params.id, userId });
    if (!existingEntry) {
      return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
    }
    
    // Prepare update data
    const updateData: any = {};
    
    if (mood) updateData.mood = mood;
    if (title !== undefined) updateData.title = title;
    if (content) {
      updateData.encryptedContent = encrypt(content);
      updateData.content = ''; // Clear plain text
      updateData.wordCount = content.trim().split(/\s+/).filter((w: string) => w.length > 0).length;
    }
    if (tags) updateData.tags = tags;
    if (isFavorite !== undefined) updateData.isFavorite = isFavorite;
    if (isPinned !== undefined) updateData.isPinned = isPinned;
    
    const updatedEntry = await DiaryEntry.findOneAndUpdate(
      { _id: params.id, userId },
      updateData,
      { new: true }
    ).lean();
    
    // Decrypt for response
    const decryptedEntry = {
      ...updatedEntry,
      content: content || (updatedEntry?.encryptedContent ? decrypt(updatedEntry.encryptedContent) : ''),
      encryptedContent: undefined
    };
    
    return NextResponse.json({ 
      success: true, 
      entry: decryptedEntry,
      message: 'Diary entry updated successfully'
    });
    
  } catch (error) {
    console.error('PUT diary entry error:', error);
    return NextResponse.json({ error: 'Failed to update diary entry' }, { status: 500 });
  }
}

// DELETE /api/diary/[id] - Delete diary entry
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const deletedEntry = await DiaryEntry.findOneAndDelete({ 
      _id: params.id, 
      userId 
    });
    
    if (!deletedEntry) {
      return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Diary entry deleted successfully'
    });
    
  } catch (error) {
    console.error('DELETE diary entry error:', error);
    return NextResponse.json({ error: 'Failed to delete diary entry' }, { status: 500 });
  }
}
