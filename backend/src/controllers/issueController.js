const Issue = require('../models/Issue');
const ApiError = require('../utils/ApiError');
const { STATUSES, PRIORITIES, canTransition } = require('../utils/workflow');

const EDITABLE_FIELDS = ['title', 'description', 'priority', 'status', 'assignee'];

const pick = (obj, keys) =>
  keys.reduce((acc, k) => (obj[k] !== undefined ? { ...acc, [k]: obj[k] } : acc), {});

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/issues?status=&priority=&q=&page=&limit=
exports.listIssues = async (req, res, next) => {
  try {
    const { status, priority, q } = req.query;
    const filter = {};

    if (status) {
      if (!STATUSES.includes(status)) throw new ApiError(400, `Invalid status filter: ${status}`);
      filter.status = status;
    }
    if (priority) {
      if (!PRIORITIES.includes(priority)) throw new ApiError(400, `Invalid priority filter: ${priority}`);
      filter.priority = priority;
    }
    if (q !== undefined && typeof q !== 'string') {
      throw new ApiError(400, 'Invalid search query');
    }
    if (q && q.trim()) {
      const rx = new RegExp(escapeRegex(q.trim()), 'i');
      filter.$or = [{ title: rx }, { description: rx }];
    }

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);

    const [items, total] = await Promise.all([
      Issue.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Issue.countDocuments(filter),
    ]);

    res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 });
  } catch (err) {
    next(err);
  }
};

// GET /api/issues/stats  -> counts per status
exports.getStats = async (_req, res, next) => {
  try {
    const rows = await Issue.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const stats = Object.fromEntries(STATUSES.map((s) => [s, 0]));
    rows.forEach((r) => {
      stats[r._id] = r.count;
    });
    res.json(stats);
  } catch (err) {
    next(err);
  }
};

exports.getIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) throw new ApiError(404, 'Issue not found');
    res.json(issue);
  } catch (err) {
    next(err);
  }
};

exports.createIssue = async (req, res, next) => {
  try {
    const data = pick(req.body, EDITABLE_FIELDS);
    // New issues always start as Open so the workflow can't be skipped.
    data.status = 'Open';
    const issue = await Issue.create(data);
    res.status(201).json(issue);
  } catch (err) {
    next(err);
  }
};

exports.updateIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) throw new ApiError(404, 'Issue not found');
    if (issue.status === 'Closed') throw new ApiError(409, 'Closed issues cannot be updated');

    const updates = pick(req.body, EDITABLE_FIELDS);
    if (Object.keys(updates).length === 0) {
      throw new ApiError(400, 'No valid fields to update');
    }

    if (updates.status && STATUSES.includes(updates.status) && !canTransition(issue.status, updates.status)) {
      throw new ApiError(
        409,
        `Invalid status transition: ${issue.status} -> ${updates.status}`
      );
    }

    issue.set(updates);
    await issue.save(); // runs schema validators
    res.json(issue);
  } catch (err) {
    next(err);
  }
};

exports.deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) throw new ApiError(404, 'Issue not found');
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
