import express from 'express';
import {
  createIssue,
  deleteIssue,
  getIssueById,
  getIssues,
  getIssueStats,
  updateIssue,
} from '../controllers/issueController.js';

const router = express.Router();

router.get('/stats', getIssueStats);
router.route('/').get(getIssues).post(createIssue);
router.route('/:id').get(getIssueById).patch(updateIssue).delete(deleteIssue);

export default router;
