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

const adminAccess = authorize('admin', 'super_admin', 'branch_admin');

router.get('/', (req, res, next) => {
  if (req.query.includeDrafts !== 'true') return next();

  res.set('Cache-Control', 'private, no-store');
  return protect(req, res, () => adminAccess(req, res, next));
}, getBlogs);
router.get('/:id', getBlogById);
router.post('/', protect, adminAccess, createBlog);
router.put('/:id', protect, adminAccess, updateBlog);
router.delete('/:id', protect, adminAccess, deleteBlog);

module.exports = router;

