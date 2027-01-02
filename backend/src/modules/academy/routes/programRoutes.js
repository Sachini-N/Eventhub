'use strict';
const express = require('express');
const {
  getPrograms,
  getProgramBySlug,
  createProgram,
  updateProgram,
  deleteProgram,
} = require('../controllers/programController.js');
const { protect, adminOnly } = require('../middleware/auth.js');

const router = express.Router();

router.route('/').get(getPrograms).post(protect, adminOnly, createProgram);
router
  .route('/:slug')
  .get(getProgramBySlug)
  .put(protect, adminOnly, updateProgram)
  .delete(protect, adminOnly, deleteProgram);

module.exports = router;

