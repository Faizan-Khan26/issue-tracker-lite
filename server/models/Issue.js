import mongoose from 'mongoose';

export const ISSUE_STATUSES = ['Open', 'In Progress', 'Resolved'];
export const ISSUE_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Issue title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: ISSUE_STATUSES,
        message: 'Status must be Open, In Progress, or Resolved',
      },
      default: 'Open',
      index: true,
    },
    priority: {
      type: String,
      enum: {
        values: ISSUE_PRIORITIES,
        message: 'Priority must be Low, Medium, High, or Critical',
      },
      default: 'Medium',
      index: true,
    },
    assignee: {
      type: String,
      trim: true,
      maxlength: [60, 'Assignee name cannot exceed 60 characters'],
      default: 'Unassigned',
    },
  },
  {
    timestamps: true,
  }
);

issueSchema.index({ createdAt: -1 });

const Issue = mongoose.model('Issue', issueSchema);
export default Issue;
