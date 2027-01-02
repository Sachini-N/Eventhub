'use strict';
const mongoose = require('mongoose');

const facilitatorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide facilitator name'],
      trim: true,
    },
    designation: {
      type: String,
      default: '',
      trim: true,
    },
    category: {
      type: String,
      default: 'Business & Incubation',
      trim: true,
    },
    bio: {
      type: String,
      default: '',
      trim: true,
    },
    avatar: {
      type: String,
      default: '',
      trim: true,
    },
    expertise: {
      type: [String],
      default: [],
    },
    sessionsBadge: {
      type: String,
      default: '',
      trim: true,
    },
    recentSession: {
      type: String,
      default: '',
      trim: true,
    },
    linkedinUrl: {
      type: String,
      default: '',
      trim: true,
    },
    verified: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

facilitatorSchema.index({ category: 1, order: 1, createdAt: -1 });

const Facilitator = mongoose.model('Facilitator', facilitatorSchema);
module.exports = Facilitator;

