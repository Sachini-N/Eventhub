import mongoose from 'mongoose';
import Workshop from '../models/Workshop.js';
import Program from '../models/Program.js';
import { mockStore } from '../config/mockStore.js';
import { connectDB } from '../config/db.js';
import { parsePagination } from '../../../common/pagination.js';

const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all workshops
export const getWorkshops = async (req, res, next) => {
  try {
    const { programSlug, programId, status } = req.query;
    const { page, limit, skip } = parsePagination(req.query);

    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }

    if (isDbConnected()) {
      const filter = {};
      if (programSlug) filter.programSlug = programSlug;
      if (programId) filter.programId = programId;
      if (status) filter.status = status;

      const workshops = await Workshop.find(filter)
        .select('-__v')
        .populate('programId', 'title slug badge')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

      // Allow immediate updates when cache-busted or authenticated; short edge cache otherwise
      if (req.query._t || req.headers.authorization) {
        res.setHeader('Cache-Control', 'no-store');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=10, must-revalidate');
      }
      return res.json({ success: true, count: workshops.length, page, data: workshops });
    }

    // In-memory fallback
    let list = [...mockStore.workshops];
    if (programSlug) list = list.filter((w) => w.programSlug === programSlug);
    if (programId) list = list.filter((w) => w.programId === programId);
    if (status) list = list.filter((w) => w.status === status);

    res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single workshop by slug with access verification
export const getWorkshopBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    if (isDbConnected()) {
      let workshop = await Workshop.findOne({ slug }).populate('programId');
      if (!workshop && slug.match(/^[0-9a-fA-F]{24}$/)) {
        workshop = await Workshop.findById(slug).populate('programId');
      }

      if (!workshop) {
        return res.status(404).json({ success: false, message: 'Workshop not found' });
      }

      const workshopData = workshop.toObject();
      workshopData.isLocked = false;

      return res.json({
        success: true,
        data: workshopData,
        access: {
          hasAccess: true,
          status: req.user?.role === 'admin' ? 'Admin Access' : 'Open Access',
          parentProgramSlug: workshop.programSlug,
          parentProgramTitle: workshop.programTitle || workshop.programId?.title,
        },
      });
    }

    // In-memory fallback
    const workshop = mockStore.workshops.find((w) => w.slug === slug || w._id === slug || w.id === slug);
    if (!workshop) {
      return res.status(404).json({ success: false, message: 'Workshop not found' });
    }

    const workshopData = { ...workshop };
    workshopData.isLocked = false;

    res.json({
      success: true,
      data: workshopData,
      access: {
        hasAccess: true,
        status: req.user?.role === 'admin' ? 'Admin Access' : 'Open Access',
        parentProgramSlug: workshop.programSlug,
        parentProgramTitle: workshop.programTitle,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create workshop (admin)
export const createWorkshop = async (req, res, next) => {
  try {
    const {
      title,
      description,
      programId,
      date = '',
      startTime = '',
      endTime = '',
      venue,
      isOnline,
      meetingLink,
      speakerName,
      speakerDescription,
      speakerAvatar,
      topicsCovered,
      learningOutcomes,
      additionalInstructions,
      status,
      capacity,
      coverImage,
    } = req.body;

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    if (isDbConnected()) {
      const parentProgram = await Program.findById(programId);
      if (!parentProgram) {
        return res.status(400).json({
          success: false,
          message: 'Valid parent program ID is required. Workshop must belong to a program.',
        });
      }

      const workshop = await Workshop.create({
        title,
        slug,
        description,
        coverImage: coverImage || '',
        programId: parentProgram._id,
        programSlug: parentProgram.slug,
        programTitle: parentProgram.title,
        date: date || '',
        startTime: startTime || '',
        endTime: endTime || '',
        venue: venue || 'TRACE Expert City, Bay 05, Maradana',
        isOnline: Boolean(isOnline),
        meetingLink: meetingLink || '',
        speakerName,
        speakerDescription: speakerDescription || '',
        speakerAvatar: speakerAvatar || '',
        topicsCovered: Array.isArray(topicsCovered)
          ? topicsCovered
          : typeof topicsCovered === 'string'
          ? topicsCovered.split(',').map((t) => t.trim())
          : [],
        learningOutcomes: Array.isArray(learningOutcomes)
          ? learningOutcomes
          : typeof learningOutcomes === 'string'
          ? learningOutcomes.split(',').map((t) => t.trim())
          : [],
        additionalInstructions: additionalInstructions || '',
        status: status || 'Upcoming',
        capacity: capacity || 50,
      });

      return res.status(201).json({
        success: true,
        data: workshop,
        message: 'Workshop created successfully under ' + parentProgram.title,
      });
    }

    // In-memory fallback
    const parentProgram = mockStore.programs.find(
      (p) => p._id === programId || p.id === programId || p.slug === programId
    ) || mockStore.programs[0];

    const newWorkshop = {
      _id: `mock_wk_${Date.now()}`,
      id: `mock_wk_${Date.now()}`,
      title,
      slug,
      description,
      coverImage: coverImage || '',
      programId: parentProgram._id || parentProgram.id,
      programSlug: parentProgram.slug,
      programTitle: parentProgram.title,
      date: date || '',
      startTime: startTime || '',
      endTime: endTime || '',
      venue: venue || 'TRACE Expert City, Bay 05, Maradana',
      isOnline: Boolean(isOnline),
      meetingLink: meetingLink || '',
      speakerName,
      speakerDescription: speakerDescription || '',
      speakerAvatar: speakerAvatar || '',
      topicsCovered: Array.isArray(topicsCovered)
        ? topicsCovered
        : typeof topicsCovered === 'string'
        ? topicsCovered.split(',').map((t) => t.trim())
        : [],
      learningOutcomes: Array.isArray(learningOutcomes)
        ? learningOutcomes
        : typeof learningOutcomes === 'string'
        ? learningOutcomes.split(',').map((t) => t.trim())
        : [],
      additionalInstructions: additionalInstructions || '',
      status: status || 'Upcoming',
      capacity: capacity || 50,
      createdAt: new Date(),
    };

    mockStore.workshops.push(newWorkshop);
    res.status(201).json({
      success: true,
      data: newWorkshop,
      message: 'Workshop created successfully under ' + parentProgram.title,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update workshop (admin)
export const updateWorkshop = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }

    const id = req.params.id || req.params.slug;
    const updateData = { ...req.body };
    delete updateData._id;
    delete updateData.id;
    delete updateData.__v;
    delete updateData.createdAt;
    delete updateData.updatedAt;

    if (typeof updateData.topicsCovered === 'string') {
      updateData.topicsCovered = updateData.topicsCovered
        .split(/[\n,]+/)
        .map((t) => t.trim())
        .filter(Boolean);
    }

    if (typeof updateData.learningOutcomes === 'string') {
      updateData.learningOutcomes = updateData.learningOutcomes
        .split(/[\n,]+/)
        .map((t) => t.trim())
        .filter(Boolean);
    }

    if (updateData.capacity === '' || updateData.capacity === null || updateData.capacity === undefined) {
      delete updateData.capacity;
    } else {
      const parsedCap = Number(updateData.capacity);
      if (!Number.isNaN(parsedCap) && parsedCap > 0) {
        updateData.capacity = parsedCap;
      } else {
        delete updateData.capacity;
      }
    }

    if (updateData.isOnline !== undefined) {
      updateData.isOnline = Boolean(updateData.isOnline);
    }

    ['date', 'startTime', 'endTime', 'coverImage', 'meetingLink', 'speakerDescription', 'additionalInstructions'].forEach(
      (field) => {
        if (updateData[field] === null || updateData[field] === undefined) {
          updateData[field] = '';
        }
      }
    );

    if (isDbConnected()) {
      if (updateData.programId) {
        let parentProgram = null;
        if (mongoose.Types.ObjectId.isValid(updateData.programId)) {
          parentProgram = await Program.findById(updateData.programId);
        } else if (typeof updateData.programId === 'string') {
          parentProgram = await Program.findOne({ slug: updateData.programId });
        }
        if (parentProgram) {
          updateData.programId = parentProgram._id;
          updateData.programSlug = parentProgram.slug;
          updateData.programTitle = parentProgram.title;
        } else {
          delete updateData.programId;
        }
      } else {
        delete updateData.programId;
      }

      let updated = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        updated = await Workshop.findByIdAndUpdate(id, updateData, {
          returnDocument: 'after',
          runValidators: true,
        });
      }
      if (!updated) {
        updated = await Workshop.findOneAndUpdate({ slug: id }, updateData, {
          returnDocument: 'after',
          runValidators: true,
        });
      }
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Workshop not found' });
      }
      return res.json({ success: true, data: updated, message: 'Workshop updated successfully' });
    }

    // In-memory fallback
    const idx = mockStore.workshops.findIndex((w) => w._id === id || w.id === id || w.slug === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Workshop not found' });
    }

    if (updateData.programId) {
      const parentProgram = mockStore.programs.find(
        (p) => p._id === updateData.programId || p.id === updateData.programId || p.slug === updateData.programId
      );
      if (parentProgram) {
        updateData.programSlug = parentProgram.slug;
        updateData.programTitle = parentProgram.title;
      }
    }

    mockStore.workshops[idx] = {
      ...mockStore.workshops[idx],
      ...updateData,
    };

    res.json({ success: true, data: mockStore.workshops[idx], message: 'Workshop updated successfully' });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// @desc    Delete workshop (admin)
export const deleteWorkshop = async (req, res, next) => {
  try {
    const id = req.params.id || req.params.slug;

    if (isDbConnected()) {
      let deleted = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        deleted = await Workshop.findByIdAndDelete(id);
      }
      if (!deleted) {
        deleted = await Workshop.findOneAndDelete({ slug: id });
      }
      return res.json({ success: true, message: 'Workshop deleted successfully' });
    }

    mockStore.workshops = mockStore.workshops.filter((w) => w._id !== id && w.id !== id && w.slug !== id);
    res.json({ success: true, message: 'Workshop deleted successfully' });
  } catch (error) {
    next(error);
  }
};
