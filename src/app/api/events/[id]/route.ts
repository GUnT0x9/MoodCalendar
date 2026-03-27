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

// GET /api/events/[id] - Get specific calendar event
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
    
    const event = await CalendarEvent.findOne({ 
      _id: params.id, 
      userId 
    }).lean();
    
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true, 
      event 
    });
    
  } catch (error) {
    console.error('GET calendar event error:', error);
    return NextResponse.json({ error: 'Failed to fetch calendar event' }, { status: 500 });
  }
}

// PUT /api/events/[id] - Update calendar event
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
    
    // Find existing event
    const existingEvent = await CalendarEvent.findOne({ _id: params.id, userId });
    if (!existingEvent) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }
    
    // Prepare update data
    const updateData: any = {};
    
    if (title) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (startDateTime) updateData.startDateTime = startDateTime;
    if (endDateTime) updateData.endDateTime = endDateTime;
    if (isAllDay !== undefined) updateData.isAllDay = isAllDay;
    if (timezone) updateData.timezone = timezone;
    if (category) updateData.category = category;
    if (color) updateData.color = color;
    if (linkedEntryId !== undefined) updateData.linkedEntryId = linkedEntryId;
    
    const updatedEvent = await CalendarEvent.findOneAndUpdate(
      { _id: params.id, userId },
      updateData,
      { new: true }
    ).lean();
    
    return NextResponse.json({ 
      success: true, 
      event: updatedEvent,
      message: 'Calendar event updated successfully'
    });
    
  } catch (error) {
    console.error('PUT calendar event error:', error);
    return NextResponse.json({ error: 'Failed to update calendar event' }, { status: 500 });
  }
}

// DELETE /api/events/[id] - Delete calendar event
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
    
    const deletedEvent = await CalendarEvent.findOneAndDelete({ 
      _id: params.id, 
      userId 
    });
    
    if (!deletedEvent) {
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
