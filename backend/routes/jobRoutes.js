const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createJob, getJobs, getJobById, applyJob } = require('../controllers/jobController');

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', protect, createJob);
router.post('/:id/apply', protect, applyJob);

module.exports = router;
