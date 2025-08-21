const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pool = require('../utils/database');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './public/uploads/temp';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  }
});

// Middleware to ensure authentication
const ensureAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Authentication required' });
};

// Get all projects for user
router.get('/list', ensureAuthenticated, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM projects WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Projects list error:', err);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Create new project with file upload
router.post('/create', ensureAuthenticated, upload.array('documents', 5), async (req, res) => {
  try {
    const { project_name, project_reference, client_name, project_type } = req.body;
    const files = req.files;

    // Basic validation
    if (!project_name || !project_type) {
      return res.status(400).json({ error: 'Project name and type are required' });
    }

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'At least one document is required' });
    }

    // Create project record
    const projectResult = await pool.query(
      'INSERT INTO projects (user_id, project_name, project_reference, client_name, project_type, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [req.user.id, project_name, project_reference, client_name, project_type, 'processing']
    );

    const project = projectResult.rows[0];

    // Store file information (for now, we'll just log them)
    console.log('📁 Files uploaded for project:', project.id);
    files.forEach(file => {
      console.log(`- ${file.originalname} (${file.size} bytes)`);
    });

    // For now, we'll simulate processing and return success
    // In the next step, we'll add AI processing here

    res.json({
      message: 'Project created successfully',
      project: project,
      files_uploaded: files.length,
      next_step: 'AI processing will be added next'
    });

  } catch (err) {
    console.error('Project creation error:', err);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

module.exports = router;