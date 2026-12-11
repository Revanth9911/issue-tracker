const express = require('express');
const ctrl = require('../controllers/issueController');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.get('/', ctrl.listIssues);
router.post('/', ctrl.createIssue);
router.get('/stats', ctrl.getStats); // must be before '/:id'
router.get('/:id', validateObjectId, ctrl.getIssue);
router.patch('/:id', validateObjectId, ctrl.updateIssue);
router.delete('/:id', validateObjectId, ctrl.deleteIssue);

module.exports = router;
