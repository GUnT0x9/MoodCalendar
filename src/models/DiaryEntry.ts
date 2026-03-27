import mongoose, { Schema, Document } from 'mongoose';
import { Mood } from '@/types';

export interface IDiaryEntry extends Document {
  userId: string;
  entryDate: string;
  entryTime: string;
  timezone: string;
  mood: Mood;
  title?: string;
  content: string;
  encryptedContent?: string;
  wordCount: number;
  tags: string[];
  images: string[]; // Array of image URLs
  isFavorite: boolean;
  isPinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MoodSchema = new Schema({
  emoji: { type: String, required: true },
  name: { type: String, required: true },
  color: { type: String, required: true },
  score: { type: Number, required: true },
  intensity: { type: Number }
}, { _id: false });

const DiaryEntrySchema = new Schema<IDiaryEntry>({
  userId: {
    type: String,
    required: true,
    index: true
  },
  entryDate: {
    type: String,
    required: true,
    index: true
  },
  entryTime: {
    type: String,
    required: true
  },
  timezone: {
    type: String,
    required: true,
    default: 'Asia/Seoul'
  },
  mood: {
    type: MoodSchema,
    required: true
  },
  title: {
    type: String,
    trim: true
  },
  content: {
    type: String,
    default: ''
  },
  encryptedContent: {
    type: String,
    default: null
  },
  wordCount: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true
  }],
  images: [{
    type: String,
    default: []
  }],
  isFavorite: {
    type: Boolean,
    default: false
  },
  isPinned: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Compound index for userId + entryDate for efficient queries
DiaryEntrySchema.index({ userId: 1, entryDate: 1 });

// Index for favorite entries
DiaryEntrySchema.index({ userId: 1, isFavorite: 1 });

export default mongoose.models.DiaryEntry || mongoose.model<IDiaryEntry>('DiaryEntry', DiaryEntrySchema);
