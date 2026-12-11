// Allowed status workflow: Open -> In Progress -> Resolved -> Closed.
// Resolved issues can be reopened; Closed is final.
const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

const TRANSITIONS = {
  Open: ['In Progress'],
  'In Progress': ['Open', 'Resolved'],
  Resolved: ['Open', 'Closed'],
  Closed: [],
};

function canTransition(from, to) {
  if (from === to) return true;
  return (TRANSITIONS[from] || []).includes(to);
}

module.exports = { STATUSES, PRIORITIES, TRANSITIONS, canTransition };
