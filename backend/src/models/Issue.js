const mongoose = require('mongoose');
const { STATUSES, PRIORITIES } = require('../utils/workflow');

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title must be at most 120 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Description must be at most 2000 characters'],
      default: '',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: 'Priority must be one of: ' + PRIORITIES.join(', ') },
      default: 'Medium',
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') },
      default: 'Open',
    },
    assignee: {
      type: String,
      trim: true,
      maxlength: [60, 'Assignee must be at most 60 characters'],
      default: '',
    },
  },
  { timestamps: true }
);

issueSchema.index({ status: 1, priority: 1, createdAt: -1 });

module.exports = mongoose.model('Issue', issueSchema);
