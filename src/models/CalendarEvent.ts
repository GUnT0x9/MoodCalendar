import mongoose, { Schema, Document } from 'mongoose';

export interface ICalendarEvent extends Document {
  userId: string;
  title: string;
  description?: string;
  startDateTime: string;
  endDateTime: string;
  isAllDay: boolean;
  timezone: string;
  category: 'work' | 'personal' | 'health' | 'social' | 'other';
  color: string;
  linkedEntryId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CalendarEventSchema = new Schema<ICalendarEvent>({
  userId: {
    type: String,
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  startDateTime: {
    type: String,
    required: true,
    index: true
  },
  endDateTime: {
    type: String,
    required: true
  },
  isAllDay: {
    type: Boolean,
    default: false
  },
  timezone: {
    type: String,
    required: true,
    default: 'Asia/Seoul'
  },
  category: {
    type: String,
    enum: ['work', 'personal', 'health', 'social', 'other'],
    default: 'other'
  },
  color: {
    type: String,
    default: '#6366F1'
  },
  linkedEntryId: {
    type: String,
    index: true
  }
}, {
  timestamps: true
});

// Compound index for userId + startDateTime for efficient queries
CalendarEventSchema.index({ userId: 1, startDateTime: 1 });

export default mongoose.models.CalendarEvent || mongoose.model<ICalendarEvent>('CalendarEvent', CalendarEventSchema);
