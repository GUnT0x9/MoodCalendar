import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  startDateTime: Date;
  endDateTime: Date;
  isAllDay: boolean;
  timezone: string;
  recurrence?: {
    type: 'daily' | 'weekly' | 'monthly';
    interval: number;
    endDate?: Date;
  };
  category: 'work' | 'personal' | 'health' | 'social' | 'other';
  color?: string;
  linkedEntryId?: mongoose.Types.ObjectId;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    startDateTime: {
      type: Date,
      required: true,
    },
    endDateTime: {
      type: Date,
      required: true,
    },
    isAllDay: {
      type: Boolean,
      default: false,
    },
    timezone: {
      type: String,
      default: 'Asia/Seoul',
    },
    recurrence: {
      type: {
        type: String,
        enum: ['daily', 'weekly', 'monthly'],
      },
      interval: Number,
      endDate: Date,
    },
    category: {
      type: String,
      enum: ['work', 'personal', 'health', 'social', 'other'],
      default: 'other',
    },
    color: String,
    linkedEntryId: {
      type: Schema.Types.ObjectId,
      ref: 'DiaryEntry',
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
EventSchema.index({ userId: 1, startDateTime: 1 });
EventSchema.index({ userId: 1, startDateTime: -1, endDateTime: 1 });

export const Event = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);
