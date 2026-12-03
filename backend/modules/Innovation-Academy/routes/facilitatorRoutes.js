import express from 'express';
import {
  getFacilitators,
  createFacilitator,
  updateFacilitator,
  deleteFacilitator,
} from '../controllers/facilitatorController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(getFacilitators).post(protect, adminOnly, createFacilitator);
router
  .route('/:id')
  .put(protect, adminOnly, updateFacilitator)
  .delete(protect, adminOnly, deleteFacilitator);

export default router;

