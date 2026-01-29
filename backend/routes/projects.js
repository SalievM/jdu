const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { authMiddleware } = require('../middleware/auth');

// Get all projects (PUBLIC)
router.get('/', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (category) query.category = category;
    if (search) {
      query.$or = [
        { 'title.ja': { $regex: search, $options: 'i' } },
        { 'title.uz': { $regex: search, $options: 'i' } },
        { 'title.ru': { $regex: search, $options: 'i' } }
      ];
    }

    const projects = await Project.find(query)
      .populate('category')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(query);

    res.json({
      projects,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single project (PUBLIC)
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('category');
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create project (PROTECTED - requires authentication)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, category, externalLink, imageUrl, mockupUrl, developers, technologies, status } = req.body;

    const project = new Project({
      title,
      description,
      category,
      externalLink,
      imageUrl,
      mockupUrl,
      developers,
      technologies,
      status
    });

    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update project (PROTECTED)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete project (PROTECTED)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
