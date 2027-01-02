'use strict';
const express = require('express');
const {
  getFacilitators,
  createFacilitator,
  updateFacilitator,
  deleteFacilitator,
} = require('../controllers/facilitatorController.js');
const { protect, adminOnly } = require('../middleware/auth.js');

const router = express.Router();

router.route('/').get(getFacilitators).post(protect, adminOnly, createFacilitator);
router
  .route('/:id')
  .put(protect, adminOnly, updateFacilitator)
  .delete(protect, adminOnly, deleteFacilitator);

module.exports = router;

