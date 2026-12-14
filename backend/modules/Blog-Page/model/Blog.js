const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      enum: ['Delegation Visit', 'Visit', 'Events', 'Session', 'Technology', 'News', 'Innovation', 'Community'],
      default: 'Visit',
    },
    description: {
      type: String,
      required: true,
    },
    publishedDate: {
      type: String,
      required: true,
      trim: true,
    },
    publishedTime: {
      type: String,
      default: '',
      trim: true,
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length <= 4,
        message: 'A blog post can include at most 4 photos.',
      },
    },
    location: {
      type: String,
      default: 'TRACE Expert City, Colombo 10',
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    sourceUrl: {
      type: String,
      default: 'https://tracesrilanka.lk/blog',
      trim: true,
    },
    createdBy: {
      type: String,
      default: 'TRACE Admin',
      trim: true,
    },
  },
  { timestamps: true }
);

blogSchema.index({ publishedDate: -1, createdAt: -1 });
blogSchema.index({ category: 1, isPublished: 1 });

module.exports = mongoose.models.Blog || mongoose.model('Blog', blogSchema);

