'use strict';
const express = require('express');
const {
  createVisitRequest,
  getMyVisitRequests,
  getAllVisitRequests,
  updateVisitStatus,
} = require('../controllers/visitController.js');
const { protect, adminOnly, optionalAuth } = require('../middleware/auth.js');

const router = express.Router();

router.post('/', optionalAuth, createVisitRequest);
router.get('/my', protect, getMyVisitRequests);
router.get('/', protect, adminOnly, getAllVisitRequests);
router.put('/:id', protect, adminOnly, updateVisitStatus);

module.exports = router;

