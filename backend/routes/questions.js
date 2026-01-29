const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// Get all questions for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const questions = await Question.find({ projectId: req.params.projectId })
      .sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single question
router.get('/:id', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found' });
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create question
router.post('/', async (req, res) => {
  try {
    const { projectId, title, content, author } = req.body;
    const question = new Question({ projectId, title, content, author });
    await question.save();
    res.status(201).json(question);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add reply to question
router.post('/:id/reply', async (req, res) => {
  try {
    const { content, author } = req.body;
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    question.replies.push({ content, author });
    await question.save();
    res.json(question);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update question status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    );
    if (!question) return res.status(404).json({ error: 'Question not found' });
    res.json(question);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete question
router.delete('/:id', async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found' });
    res.json({ message: 'Question deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
