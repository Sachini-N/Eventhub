'use strict';
const express = require('express');
const {
  registerProgram,
  getMyRegistrations,
  getAllRegistrations,
  updateRegistrationStatus,
  checkProgramAccess,
  deleteRegistration,
} = require('../controllers/registrationController.js');
const { protect, adminOnly } = require('../middleware/auth.js');

const router = express.Router();

router.post('/', protect, registerProgram);
router.get('/my', protect, getMyRegistrations);
router.get('/check-access/:programSlug', protect, checkProgramAccess);
router.get('/', protect, adminOnly, getAllRegistrations);
router.put('/:id/status', protect, adminOnly, updateRegistrationStatus);
router.delete('/:id', protect, adminOnly, deleteRegistration);

module.exports = router;

