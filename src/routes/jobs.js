const express = require('express');
const router = express.Router();
const { createJob, listJobs } = require('../controllers/jobController');

router.post('/', createJob);
router.get('/', listJobs);

module.exports = router;
