'use strict';
const express = require('express');
const {
  getWorkshops,
  getWorkshopBySlug,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop,
} = require('../controllers/workshopController.js');
const { protect, adminOnly, optionalAuth } = require('../middleware/auth.js');

const router = express.Router();

router.route('/').get(getWorkshops).post(protect, adminOnly, createWorkshop);
router
  .route('/:slug')
  .get(optionalAuth, getWorkshopBySlug)
  .put(protect, adminOnly, updateWorkshop)
  .delete(protect, adminOnly, deleteWorkshop);

module.exports = router;

