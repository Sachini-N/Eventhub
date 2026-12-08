const mongoose = require('mongoose');
const Blog = require('../model/Blog');
const { SEED_BLOGS } = require('../data/seedBlogs');
const logger = require('../../../common/logger');

const VALID_CATEGORIES = new Set(['Visit', 'Events', 'Session', 'Technology', 'News', 'Innovation', 'Community']);

const createSlug = (title = '') => {
  const base = String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
  return `${base || 'blog-post'}-${Date.now().toString(36)}`;
};

const normalizeImages = (images) => {
  if (!Array.isArray(images)) return [];
  return images
    .map((url) => String(url || '').trim())
    .filter(Boolean)
    .slice(0, 4);
};

const normalizeCategory = (category) =>
  VALID_CATEGORIES.has(category) ? category : 'News';

let seedPromise = null;

const seedInitialBlogs = async () => {
  if (mongoose.connection.readyState !== 1) return;
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      const existingCount = await Blog.countDocuments().maxTimeMS(4000);
      if (existingCount === 0) {
        await Blog.insertMany(SEED_BLOGS, { ordered: false });
        logger.info({ count: SEED_BLOGS.length }, 'Seeded initial TRACE blog posts');
      }
    } catch (err) {
      logger.warn({ err: err.message }, 'Blog seed check skipped or already seeded');
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
};

// GET /api/blogs
const getBlogs = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await seedInitialBlogs();
    }

    const { category, search, includeDrafts } = req.query;
    const query = {};

    if (includeDrafts !== 'true') {
      query.isPublished = { $ne: false };
    }

    if (category && category !== 'All' && VALID_CATEGORIES.has(category)) {
      query.category = category;
    }

    if (search && String(search).trim()) {
      const escaped = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      query.$or = [{ title: regex }, { description: regex }, { category: regex }];
    }

    const blogs = await Blog.find(query)
      .sort({ featured: -1, publishedDate: -1, publishedTime: -1, createdAt: -1 })
      .lean();

    res.json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    logger.error({ err: error.message }, 'Error fetching blogs');
    res.status(500).json({ success: false, message: 'Failed to load blog posts' });
  }
};

// GET /api/blogs/:id
const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const blog = isObjectId
      ? await Blog.findById(id).lean()
      : await Blog.findOne({ slug: id }).lean();

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    res.json({ success: true, data: blog });
  } catch (error) {
    logger.error({ err: error.message }, 'Error fetching blog post');
    res.status(500).json({ success: false, message: 'Failed to load blog post' });
  }
};

// POST /api/blogs
const createBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      publishedDate,
      publishedTime,
      images,
      location,
      featured,
      isPublished,
      sourceUrl,
    } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).json({ success: false, message: 'Blog title is required' });
    }
    if (!description || !String(description).trim()) {
      return res.status(400).json({ success: false, message: 'Blog description is required' });
    }
    if (!publishedDate || !String(publishedDate).trim()) {
      return res.status(400).json({ success: false, message: 'Published date is required' });
    }

    const cleanImages = normalizeImages(images);
    if (cleanImages.length === 0) {
      return res.status(400).json({ success: false, message: 'Please add at least 1 photo (up to 4 photos)' });
    }

    if (featured) {
      await Blog.updateMany({ featured: true }, { $set: { featured: false } });
    }

    const blog = await Blog.create({
      title: String(title).trim(),
      slug: createSlug(title),
      category: normalizeCategory(category),
      description: String(description).trim(),
      publishedDate: String(publishedDate).trim(),
      publishedTime: String(publishedTime || '').trim(),
      images: cleanImages,
      location: String(location || 'TRACE Expert City, Colombo 10').trim(),
      featured: Boolean(featured),
      isPublished: isPublished !== false,
      sourceUrl: String(sourceUrl || '').trim(),
      createdBy: req.user?.name || req.user?.email || 'TRACE Admin',
    });

    res.status(201).json({
      success: true,
      message: 'Blog post published successfully',
      data: blog,
    });
  } catch (error) {
    logger.error({ err: error.message }, 'Error creating blog post');
    res.status(500).json({ success: false, message: error.message || 'Failed to create blog post' });
  }
};

// PUT /api/blogs/:id
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Blog.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    const {
      title,
      category,
      description,
      publishedDate,
      publishedTime,
      images,
      location,
      featured,
      isPublished,
      sourceUrl,
    } = req.body;

    if (title !== undefined) existing.title = String(title).trim();
    if (category !== undefined) existing.category = normalizeCategory(category);
    if (description !== undefined) existing.description = String(description).trim();
    if (publishedDate !== undefined) existing.publishedDate = String(publishedDate).trim();
    if (publishedTime !== undefined) existing.publishedTime = String(publishedTime).trim();
    if (images !== undefined) {
      const cleanImages = normalizeImages(images);
      if (cleanImages.length === 0) {
        return res.status(400).json({ success: false, message: 'Please keep at least 1 photo' });
      }
      existing.images = cleanImages;
    }
    if (location !== undefined) existing.location = String(location).trim();
    if (isPublished !== undefined) existing.isPublished = Boolean(isPublished);
    if (sourceUrl !== undefined) existing.sourceUrl = String(sourceUrl).trim();

    if (featured !== undefined) {
      if (featured && !existing.featured) {
        await Blog.updateMany({ _id: { $ne: existing._id }, featured: true }, { $set: { featured: false } });
      }
      existing.featured = Boolean(featured);
    }

    await existing.save();

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: existing,
    });
  } catch (error) {
    logger.error({ err: error.message }, 'Error updating blog post');
    res.status(500).json({ success: false, message: error.message || 'Failed to update blog post' });
  }
};

// DELETE /api/blogs/:id
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Blog.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    res.json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    logger.error({ err: error.message }, 'Error deleting blog post');
    res.status(500).json({ success: false, message: 'Failed to delete blog post' });
  }
};

module.exports = {
  seedInitialBlogs,
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
};

