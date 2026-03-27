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

// GET /api/diary - Get all diary entries for user
export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { searchParams } = new URL(req.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    // Build query
    const query: any = { userId };
    
    if (startDate && endDate) {
      query.entryDate = {
        $gte: startDate,
        $lte: endDate
      };
    }
    
    const entries = await DiaryEntry.find(query)
      .sort({ entryDate: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    
    // Decrypt content for response
    const decryptedEntries = entries.map((entry: any) => ({
      ...entry,
      content: entry.encryptedContent ? decrypt(entry.encryptedContent) : entry.content,
      encryptedContent: undefined // Don't send encrypted content to client
    }));
    
    return NextResponse.json({ 
      success: true, 
      entries: decryptedEntries,
      count: decryptedEntries.length
    });
    
  } catch (error) {
    console.error('GET diary entries error:', error);
    return NextResponse.json({ error: 'Failed to fetch diary entries' }, { status: 500 });
  }
}

// POST /api/diary - Create new diary entry
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await req.json();
    const { mood, title, content, tags, isFavorite, entryDate, entryTime, timezone } = body;
    
    // Validate required fields
    if (!mood || !content) {
      return NextResponse.json({ error: 'Mood and content are required' }, { status: 400 });
    }
    
    // Encrypt content
    const encryptedContent = encrypt(content);
    
    // Calculate word count
    const wordCount = content.trim().split(/\s+/).filter((w: string) => w.length > 0).length;
    
    // Create entry
    const entry = new DiaryEntry({
      userId,
      entryDate: entryDate || new Date().toISOString().split('T')[0],
      entryTime: entryTime || new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
      timezone: timezone || 'Asia/Seoul',
      mood,
      title: title || '',
      content: '', // Don't store plain text
      encryptedContent,
      wordCount,
      tags: tags || [],
      isFavorite: isFavorite || false
    });
    
    await entry.save();
    
    // Return decrypted content for UI
    const responseEntry = {
      ...entry.toObject(),
      content: content, // Return original content for immediate display
      encryptedContent: undefined
    };
    
    return NextResponse.json({ 
      success: true, 
      entry: responseEntry,
      message: 'Diary entry saved successfully'
    }, { status: 201 });
    
  } catch (error) {
    console.error('POST diary entry error:', error);
    return NextResponse.json({ error: 'Failed to save diary entry' }, { status: 500 });
  }
}
