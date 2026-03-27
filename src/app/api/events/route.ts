import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import CalendarEvent from '@/models/CalendarEvent';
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

// GET /api/events - Get all calendar events for user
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
    
    // Build query
    const query: any = { userId };
    
    if (startDate && endDate) {
      query.$or = [
        {
          startDateTime: {
            $gte: startDate,
            $lte: endDate
          }
        },
        {
          endDateTime: {
            $gte: startDate,
            $lte: endDate
          }
        }
      ];
    }
    
    const events = await CalendarEvent.find(query)
      .sort({ startDateTime: 1 })
      .lean();
    
    return NextResponse.json({ 
      success: true, 
      events,
      count: events.length
    });
    
  } catch (error) {
    console.error('GET calendar events error:', error);
    return NextResponse.json({ error: 'Failed to fetch calendar events' }, { status: 500 });
  }
}

// POST /api/events - Create new calendar event
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await req.json();
    const { 
      title, 
      description, 
      startDateTime, 
      endDateTime, 
      isAllDay, 
      timezone, 
      category, 
      color,
      linkedEntryId 
    } = body;
    
    // Validate required fields
    if (!title || !startDateTime || !endDateTime) {
      return NextResponse.json({ error: 'Title, start date, and end date are required' }, { status: 400 });
    }
    
    const event = new CalendarEvent({
      userId,
      title,
      description: description || '',
      startDateTime,
      endDateTime,
      isAllDay: isAllDay || false,
      timezone: timezone || 'Asia/Seoul',
      category: category || 'other',
      color: color || '#6366F1',
      linkedEntryId: linkedEntryId || null
    });
    
    await event.save();
    
    return NextResponse.json({ 
      success: true, 
      event: event.toObject(),
      message: 'Calendar event created successfully'
    }, { status: 201 });
    
  } catch (error) {
    console.error('POST calendar event error:', error);
    return NextResponse.json({ error: 'Failed to create calendar event' }, { status: 500 });
  }
}

// PUT /api/events?id=xxx - Update calendar event
export async function PUT(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get('id');
    
    if (!eventId) {
      return NextResponse.json({ error: 'Event ID is required' }, { status: 400 });
    }
    
    const body = await req.json();
    const event = await CalendarEvent.findOneAndUpdate(
      { _id: eventId, userId },
      { $set: body },
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      event: event.toObject(),
      message: 'Calendar event updated successfully'
    });
    
  } catch (error) {
    console.error('PUT calendar event error:', error);
    return NextResponse.json({ error: 'Failed to update calendar event' }, { status: 500 });
  }
}

// DELETE /api/events?id=xxx - Delete calendar event
export async function DELETE(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get('id');
    
    if (!eventId) {
      return NextResponse.json({ error: 'Event ID is required' }, { status: 400 });
    }
    
    const event = await CalendarEvent.findOneAndDelete({ _id: eventId, userId });
    
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      message: 'Calendar event deleted successfully'
    });
    
  } catch (error) {
    console.error('DELETE calendar event error:', error);
    return NextResponse.json({ error: 'Failed to delete calendar event' }, { status: 500 });
  }
}
