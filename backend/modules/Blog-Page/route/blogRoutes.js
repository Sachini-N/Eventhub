const express = require('express');
const router = express.Router();
const {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} = require('../controllers/blogController');
const { protect, authorize } = require('../../event-and-space/middleware/authMiddleware');

router.get('/', getBlogs);
router.get('/:id', getBlogById);
router.post('/', protect, authorize('admin', 'super_admin', 'branch_admin'), createBlog);
router.put('/:id', protect, authorize('admin', 'super_admin', 'branch_admin'), updateBlog);
router.delete('/:id', protect, authorize('admin', 'super_admin', 'branch_admin'), deleteBlog);

module.exports = router;

