import Issue from '../models/Issue.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * GET /api/issues
 * List issues with optional status, priority, and text search filters.
 */
export const getIssues = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (priority && priority !== 'All') {
      filter.priority = priority;
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { assignee: regex }];
    }

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/issues/stats
 * Aggregate issue counts grouped by status.
 */
export const getIssueStats = async (_req, res, next) => {
  try {
    const grouped = await Issue.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const stats = {
      total: 0,
      open: 0,
      inProgress: 0,
      resolved: 0,
    };

    for (const entry of grouped) {
      stats.total += entry.count;
      if (entry._id === 'Open') stats.open = entry.count;
      if (entry._id === 'In Progress') stats.inProgress = entry.count;
      if (entry._id === 'Resolved') stats.resolved = entry.count;
    }

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/issues/:id
 * Fetch a single issue by ID.
 */
export const getIssueById = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }
    res.status(200).json({ success: true, data: issue });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/issues
 * Create a new issue.
 */
export const createIssue = async (req, res, next) => {
  try {
    const { title, description, status, priority, assignee } = req.body;
    const issue = await Issue.create({
      title,
      description,
      status,
      priority,
      assignee: assignee && assignee.trim() ? assignee.trim() : 'Unassigned',
    });

    res.status(201).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/issues/:id
 * Update an existing issue.
 */
export const updateIssue = async (req, res, next) => {
  try {
    const allowedFields = ['title', 'description', 'status', 'priority', 'assignee'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.assignee !== undefined && !String(updates.assignee).trim()) {
      updates.assignee = 'Unassigned';
    }

    const issue = await Issue.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/issues/:id
 * Delete an issue by ID.
 */
export const deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Issue deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
