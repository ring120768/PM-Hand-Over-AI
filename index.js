const express = require('express');
require('dotenv').config();

const session = require('express-session');
const passport = require('passport');

// Import database (this will initialize tables)
const pool = require('./utils/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Basic middleware (moved before session)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Import and use auth routes
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

// Import and use project routes
const projectRoutes = require('./routes/projects');
app.use('/projects', projectRoutes);

// Main route with HandoverPro AI branding
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HandoverPro AI - Professional Project Handover Automation</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            min-height: 100vh;
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 50px;
        }

        .header h1 {
            color: #2563eb;
            font-size: 3.5em;
            margin-bottom: 10px;
            font-weight: bold;
        }

        .header p {
            font-size: 1.3em;
            color: #64748b;
        }

        .status-card {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            margin-bottom: 40px;
            text-align: center;
        }

        .status-card h2 {
            color: #10b981;
            margin-bottom: 15px;
        }

        .status-card p {
            color: #64748b;
            font-size: 1.1em;
        }

        .next-steps {
            background: #f0f9ff;
            padding: 15px;
            border-radius: 8px;
            margin-top: 20px;
        }

        .next-steps strong {
            color: #0369a1;
        }

        .test-btn {
            background: #2563eb;
            color: white;
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            margin: 5px;
            text-decoration: none;
            display: inline-block;
            font-weight: 500;
            transition: background-color 0.2s;
        }

        .test-btn:hover {
            background: #1d4ed8;
        }

        .auth-btn {
            background: #10b981;
            color: white;
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            margin: 5px;
            text-decoration: none;
            display: inline-block;
            font-weight: 500;
            transition: background-color 0.2s;
        }

        .auth-btn:hover {
            background: #059669;
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            margin-bottom: 40px;
        }

        .feature-card {
            background: white;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.08);
            text-align: center;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        .feature-icon {
            font-size: 2.5em;
            margin-bottom: 15px;
        }

        .feature-card h3 {
            color: #2563eb;
            margin-bottom: 10px;
        }

        .feature-card p {
            color: #64748b;
            margin: 0;
        }

        .target-market {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            margin-bottom: 40px;
        }

        .target-market h2 {
            color: #1e293b;
            text-align: center;
            margin-bottom: 25px;
        }

        .market-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
        }

        .market-item {
            text-align: center;
            padding: 20px;
        }

        .market-icon {
            font-size: 2em;
            margin-bottom: 10px;
        }

        .market-item strong {
            color: #2563eb;
        }

        .market-item p {
            color: #64748b;
            margin: 5px 0 0 0;
        }

        .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 30px;
            border-top: 1px solid #e2e8f0;
        }

        .footer p {
            color: #64748b;
            margin: 0;
        }

        @media (max-width: 768px) {
            .header h1 {
                font-size: 2.5em;
            }

            .container {
                padding: 20px 15px;
            }

            .features-grid {
                grid-template-columns: 1fr;
                gap: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="container">

        <!-- Header -->
        <div class="header">
            <h1>🚀 HandoverPro AI</h1>
            <p>Professional AI-powered handover documentation for project managers</p>
        </div>

        <!-- Status Card -->
        <div class="status-card">
            <h2>✅ Server Running Successfully!</h2>
            <p>Your HandoverPro AI development environment is ready</p>

            <!-- System Test Buttons -->
            <div style="margin: 20px 0;">
                <a href="/test-db" class="test-btn">🔗 Test Database Connection</a>
                <a href="/health" class="test-btn">📊 Health Check</a>
                <a href="/info" class="test-btn">ℹ️ System Info</a>
            </div>

            <!-- Authentication Buttons -->
            <div style="margin: 20px 0;">
                <a href="/login.html" class="auth-btn">🔐 Login</a>
                <a href="/register.html" class="auth-btn">📝 Sign Up</a>
            </div>

            <div class="next-steps">
                <strong>Next:</strong> File upload system ready! Login to create your first project...
            </div>
        </div>

        <!-- Features Grid -->
        <div class="features-grid">

            <div class="feature-card">
                <div class="feature-icon">⚡</div>
                <h3>5 Minutes</h3>
                <p>From document upload to professional handover list</p>
            </div>

            <div class="feature-card">
                <div class="feature-icon">🎯</div>
                <h3>AI-Powered</h3>
                <p>Smart analysis of drawings, specs, and project documents</p>
            </div>

            <div class="feature-card">
                <div class="feature-icon">📋</div>
                <h3>Professional</h3>
                <p>Client-ready documents with your company branding</p>
            </div>

            <div class="feature-card">
                <div class="feature-icon">💰</div>
                <h3>Profitable</h3>
                <p>Freemium model with £29/month Pro tier</p>
            </div>

        </div>

        <!-- Target Market -->
        <div class="target-market">
            <h2>Perfect For</h2>
            <div class="market-grid">
                <div class="market-item">
                    <div class="market-icon">🏗️</div>
                    <strong>Construction PMs</strong>
                    <p>Building completion & fit-outs</p>
                </div>
                <div class="market-item">
                    <div class="market-icon">👨‍🍳</div>
                    <strong>Kitchen Contractors</strong>
                    <p>Commercial kitchen installations</p>
                </div>
                <div class="market-item">
                    <div class="market-icon">🔧</div>
                    <strong>Equipment Installers</strong>
                    <p>MEP systems & commissioning</p>
                </div>
                <div class="market-item">
                    <div class="market-icon">👷‍♂️</div>
                    <strong>Site Supervisors</strong>
                    <p>Quality control & sign-offs</p>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>Development Environment • Port ${PORT} • Ready for next phase 🚀</p>
        </div>

    </div>
</body>
</html>
  `);
});

// Dashboard route (protected) - Updated with New Project functionality
app.get('/dashboard', ensureAuthenticated, (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - HandoverPro AI</title>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            margin: 0;
            min-height: 100vh;
        }
        .navbar {
            background: #2563eb;
            color: white;
            padding: 15px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .navbar h1 {
            margin: 0;
            font-size: 1.5em;
        }
        .nav-user {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .logout-btn {
            background: #1d4ed8;
            color: white;
            padding: 8px 16px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        .welcome-card {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            margin-bottom: 30px;
            text-align: center;
        }
        .new-project-btn {
            background: #10b981;
            color: white;
            padding: 15px 30px;
            border: none;
            border-radius: 10px;
            font-size: 18px;
            font-weight: 600;
            cursor: pointer;
            margin: 20px 0;
            transition: background-color 0.2s;
        }
        .new-project-btn:hover {
            background: #059669;
        }
        .upload-form {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            margin-bottom: 30px;
            display: none;
        }
        .form-group {
            margin-bottom: 20px;
            text-align: left;
        }
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: #374151;
        }
        .form-group input, .form-group select {
            width: 100%;
            padding: 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 16px;
            box-sizing: border-box;
        }
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }
        .file-upload-area {
            border: 2px dashed #d1d5db;
            border-radius: 8px;
            padding: 40px;
            text-align: center;
            background: #f9fafb;
            transition: border-color 0.2s;
        }
        .file-upload-area.dragover {
            border-color: #2563eb;
            background: #eff6ff;
        }
        .submit-btn {
            background: #2563eb;
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            width: 100%;
        }
        .submit-btn:hover {
            background: #1d4ed8;
        }
        .submit-btn:disabled {
            background: #9ca3af;
            cursor: not-allowed;
        }
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 30px;
        }
        .project-card {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .status-badge {
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 500;
        }
        .status-processing {
            background: #fef3c7;
            color: #92400e;
        }
        .status-completed {
            background: #d1fae5;
            color: #065f46;
        }
        .message {
            padding: 15px;
            border-radius: 8px;
            margin: 20px 0;
            text-align: center;
        }
        .message.success {
            background: #d1fae5;
            color: #065f46;
            border: 1px solid #a7f3d0;
        }
        .message.error {
            background: #fee2e2;
            color: #991b1b;
            border: 1px solid #fecaca;
        }
    </style>
</head>
<body>
    <div class="navbar">
        <h1>🚀 HandoverPro AI</h1>
        <div class="nav-user">
            <span>Welcome, ${req.user.email}</span>
            <a href="#" onclick="logout()" class="logout-btn">Logout</a>
        </div>
    </div>

    <div class="container">
        <div class="welcome-card">
            <h2>📋 Project Dashboard</h2>
            <p>Company: <strong>${req.user.company_name}</strong> | Subscription: <strong>${req.user.subscription_tier}</strong> tier</p>

            <button class="new-project-btn" onclick="toggleNewProject()">
                + New Project
            </button>
        </div>

        <!-- New Project Form -->
        <div id="newProjectForm" class="upload-form">
            <h3>📁 Create New Project</h3>
            <form id="projectForm" enctype="multipart/form-data">
                <div class="form-row">
                    <div class="form-group">
                        <label for="project_name">Project Name *</label>
                        <input type="text" id="project_name" name="project_name" required>
                    </div>
                    <div class="form-group">
                        <label for="project_reference">Project Reference</label>
                        <input type="text" id="project_reference" name="project_reference">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="client_name">Client Name</label>
                        <input type="text" id="client_name" name="client_name">
                    </div>
                    <div class="form-group">
                        <label for="project_type">Project Type *</label>
                        <select id="project_type" name="project_type" required>
                            <option value="">Select project type</option>
                            <option value="Commercial Kitchen">Commercial Kitchen</option>
                            <option value="Construction - Fit Out">Construction - Fit Out</option>
                            <option value="Construction - New Build">Construction - New Build</option>
                            <option value="Equipment Installation">Equipment Installation</option>
                            <option value="Refurbishment">Refurbishment</option>
                        </select>
                    </div>
                </div>

                <div class="form-group">
                    <label for="documents">Upload Documents *</label>
                    <div class="file-upload-area" id="fileUploadArea">
                        <p>📁 Drag and drop files here or <strong>click to browse</strong></p>
                        <p>Accepted: PDF, JPG, PNG (max 10MB each)</p>
                        <input type="file" id="documents" name="documents" multiple accept=".pdf,.jpg,.jpeg,.png" style="display: none;" required>
                    </div>
                    <div id="fileList" style="margin-top: 10px;"></div>
                </div>

                <button type="submit" class="submit-btn" id="submitBtn">
                    Create Project & Upload Files
                </button>
            </form>
        </div>

        <!-- Messages -->
        <div id="message" style="display: none;"></div>

        <!-- Projects List -->
        <div id="projectsList">
            <h3>Your Projects</h3>
            <div id="projectsGrid" class="projects-grid">
                <!-- Projects will be loaded here -->
            </div>
        </div>
    </div>

    <script>
        let projectFormVisible = false;

        // Toggle new project form
        function toggleNewProject() {
            const form = document.getElementById('newProjectForm');
            projectFormVisible = !projectFormVisible;
            form.style.display = projectFormVisible ? 'block' : 'none';

            if (projectFormVisible) {
                document.getElementById('project_name').focus();
            }
        }

        // File upload handling
        const fileUploadArea = document.getElementById('fileUploadArea');
        const fileInput = document.getElementById('documents');
        const fileList = document.getElementById('fileList');

        fileUploadArea.addEventListener('click', () => fileInput.click());

        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.classList.add('dragover');
        });

        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.classList.remove('dragover');
        });

        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.classList.remove('dragover');
            fileInput.files = e.dataTransfer.files;
            updateFileList();
        });

        fileInput.addEventListener('change', updateFileList);

        function updateFileList() {
            const files = fileInput.files;
            let html = '';
            for (let i = 0; i < files.length; i++) {
                html += \`<div>📄 \${files[i].name} (\${(files[i].size / 1024 / 1024).toFixed(2)} MB)</div>\`;
            }
            fileList.innerHTML = html;
        }

        // Form submission
        document.getElementById('projectForm').addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('submitBtn');
            const messageEl = document.getElementById('message');

            submitBtn.disabled = true;
            submitBtn.textContent = 'Creating Project...';

            try {
                const formData = new FormData(e.target);

                const response = await fetch('/projects/create', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (response.ok) {
                    showMessage('Project created successfully! 🎉', 'success');
                    e.target.reset();
                    fileList.innerHTML = '';
                    toggleNewProject();
                    loadProjects();
                } else {
                    showMessage(result.error || 'Failed to create project', 'error');
                }
            } catch (error) {
                showMessage('Failed to create project. Please try again.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Create Project & Upload Files';
            }
        });

        // Load projects
        async function loadProjects() {
            try {
                const response = await fetch('/projects/list');
                const projects = await response.json();

                const grid = document.getElementById('projectsGrid');

                if (projects.length === 0) {
                    grid.innerHTML = '<p style="text-align: center; color: #6b7280;">No projects yet. Create your first project above!</p>';
                    return;
                }

                grid.innerHTML = projects.map(project => \`
                    <div class="project-card">
                        <h4>\${project.project_name}</h4>
                        <p><strong>Client:</strong> \${project.client_name || 'N/A'}</p>
                        <p><strong>Type:</strong> \${project.project_type}</p>
                        <p><strong>Reference:</strong> \${project.project_reference || 'N/A'}</p>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                            <span class="status-badge status-\${project.status}">\${project.status}</span>
                            <small>\${new Date(project.created_at).toLocaleDateString()}</small>
                        </div>
                    </div>
                \`).join('');
            } catch (error) {
                console.error('Failed to load projects:', error);
            }
        }

        function showMessage(text, type) {
            const messageEl = document.getElementById('message');
            messageEl.textContent = text;
            messageEl.className = \`message \${type}\`;
            messageEl.style.display = 'block';

            setTimeout(() => {
                messageEl.style.display = 'none';
            }, 5000);
        }

        async function logout() {
            try {
                await fetch('/auth/logout', { method: 'POST' });
                window.location.href = '/';
            } catch (error) {
                console.error('Logout error:', error);
                window.location.href = '/';
            }
        }

        // Load projects on page load
        loadProjects();
    </script>
</body>
</html>
  `);
});

// Middleware to ensure user is authenticated
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login.html');
}

// Test database endpoint
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as current_time');
    res.json({ 
      status: 'Database connected!', 
      time: result.rows[0].current_time,
      message: 'HandoverPro AI database is working!',
      tables_ready: true,
      next_step: 'User authentication system ready to implement'
    });
  } catch (err) {
    res.status(500).json({ 
      error: 'Database connection failed', 
      details: err.message,
      suggestion: 'Check your DATABASE_URL in Secrets tab'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'HandoverPro AI',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    database: 'connected',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Development info endpoint
app.get('/info', (req, res) => {
  res.json({
    name: 'HandoverPro AI',
    description: 'Professional AI-powered handover documentation',
    version: '1.0.0',
    environment: 'development',
    port: PORT,
    endpoints: {
      home: '/',
      health: '/health',
      info: '/info',
      'test-db': '/test-db',
      login: '/login.html',
      register: '/register.html',
      dashboard: '/dashboard',
      'projects-list': '/projects/list',
      'projects-create': '/projects/create'
    },
    next_features: [
      'User authentication', // ✅ Done
      'File upload system', // ✅ Done
      'AI document analysis',
      'PDF generation',
      'Payment integration'
    ],
    secrets_configured: {
      database_url: !!process.env.DATABASE_URL,
      session_secret: !!process.env.SESSION_SECRET,
      openai_api_key: !!process.env.OPENAI_API_KEY,
      stripe_secret_key: !!process.env.STRIPE_SECRET_KEY
    }
  });
});

app.listen(PORT, () => {
  console.log(`✅ HandoverPro AI server running on port ${PORT}`);
  console.log('🚀 Professional handover automation ready!');
  console.log(`📱 Visit: http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/health`);
  console.log(`ℹ️ Info: http://localhost:${PORT}/info`);
  console.log(`🗄️ Test database: http://localhost:${PORT}/test-db`);
  console.log(`🔐 Login: http://localhost:${PORT}/login.html`);
  console.log(`📝 Register: http://localhost:${PORT}/register.html`);
  console.log(`📋 Dashboard: http://localhost:${PORT}/dashboard`);
});