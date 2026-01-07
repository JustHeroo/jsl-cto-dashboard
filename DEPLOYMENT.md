# JSL - CTO Dashboard Deployment Guide

This guide will help you run the CTO Dashboard locally and deploy it to your Git repository.

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Running Locally](#running-locally)
3. [Git Repository Setup](#git-repository-setup)
4. [Deployment Options](#deployment-options)
5. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Web Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **Git**: Version 2.0 or higher ([Download Git](https://git-scm.com/downloads))
- **Text Editor** (optional): VS Code, Sublime Text, or any preferred editor
- **Local Web Server** (optional but recommended): One of the following:
  - Python (comes pre-installed on Mac/Linux)
  - Node.js with http-server
  - Live Server extension for VS Code

---

## Running Locally

### Option 1: Using Python (Recommended for Mac/Linux)

1. **Navigate to project directory**:
   ```bash
   cd path/to/jsl-cto-dashboard
   ```

2. **Start Python HTTP server**:
   
   **Python 3.x** (most common):
   ```bash
   python3 -m http.server 8000
   ```
   
   **Python 2.x** (older systems):
   ```bash
   python -m SimpleHTTPServer 8000
   ```

3. **Open browser**:
   Navigate to `http://localhost:8000`

4. **To stop the server**:
   Press `Ctrl + C` in the terminal

---

### Option 2: Using Node.js http-server

1. **Install http-server globally** (one-time setup):
   ```bash
   npm install -g http-server
   ```

2. **Navigate to project directory**:
   ```bash
   cd path/to/jsl-cto-dashboard
   ```

3. **Start server**:
   ```bash
   http-server -p 8000
   ```

4. **Open browser**:
   Navigate to `http://localhost:8000`

---

### Option 3: Using VS Code Live Server

1. **Install Live Server extension**:
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
   - Search for "Live Server"
   - Install the extension by Ritwick Dey

2. **Open project**:
   - Open the project folder in VS Code

3. **Start Live Server**:
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Or click "Go Live" in the bottom right corner

4. **Browser opens automatically**:
   Usually at `http://127.0.0.1:5500`

---

### Option 4: Direct File Opening (Not Recommended)

⚠️ **Warning**: Some features may not work due to CORS restrictions.

1. **Open index.html**:
   - Navigate to the project folder
   - Double-click `index.html`
   - Or drag it into your browser

**Note**: API calls may fail due to browser security restrictions. Use one of the server methods above for full functionality.

---

## Git Repository Setup

### Initial Setup (First Time)

1. **Initialize Git repository**:
   ```bash
   cd path/to/jsl-cto-dashboard
   git init
   ```

2. **Create .gitignore file**:
   ```bash
   echo "# System files
.DS_Store
Thumbs.db
.vscode/
.idea/

# Logs
*.log
npm-debug.log*

# Dependencies (if any)
node_modules/

# Environment variables
.env
.env.local" > .gitignore
   ```

3. **Add all files**:
   ```bash
   git add .
   ```

4. **Create first commit**:
   ```bash
   git commit -m "Initial commit: JSL CTO Dashboard"
   ```

---

### Pushing to GitHub

1. **Create a new repository on GitHub**:
   - Go to https://github.com
   - Click the "+" icon → "New repository"
   - Name: `jsl-cto-dashboard`
   - Description: "Team workload management dashboard"
   - Choose Public or Private
   - **Do NOT** initialize with README (you already have files)
   - Click "Create repository"

2. **Link local repository to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/jsl-cto-dashboard.git
   ```
   
   Replace `YOUR_USERNAME` with your GitHub username.

3. **Push to GitHub**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

4. **Verify**:
   - Refresh your GitHub repository page
   - All files should now be visible

---

### Pushing to GitLab

1. **Create a new project on GitLab**:
   - Go to https://gitlab.com
   - Click "New project" → "Create blank project"
   - Project name: `jsl-cto-dashboard`
   - Visibility: Choose appropriate level
   - **Uncheck** "Initialize repository with a README"
   - Click "Create project"

2. **Link local repository to GitLab**:
   ```bash
   git remote add origin https://gitlab.com/YOUR_USERNAME/jsl-cto-dashboard.git
   ```

3. **Push to GitLab**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

---

### Pushing to Bitbucket

1. **Create a new repository on Bitbucket**:
   - Go to https://bitbucket.org
   - Click "+" → "Repository"
   - Repository name: `jsl-cto-dashboard`
   - Access level: Choose appropriate level
   - Click "Create repository"

2. **Link local repository to Bitbucket**:
   ```bash
   git remote add origin https://bitbucket.org/YOUR_USERNAME/jsl-cto-dashboard.git
   ```

3. **Push to Bitbucket**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

---

### Making Changes and Updating

After making changes to your code:

1. **Check status**:
   ```bash
   git status
   ```

2. **Add changes**:
   ```bash
   git add .
   ```
   
   Or add specific files:
   ```bash
   git add index.html css/style.css
   ```

3. **Commit changes**:
   ```bash
   git commit -m "Description of changes"
   ```
   
   Examples:
   - `git commit -m "Add new feature: export to PDF"`
   - `git commit -m "Fix: workload calculation bug"`
   - `git commit -m "Update: improve mobile responsiveness"`

4. **Push to remote**:
   ```bash
   git push
   ```

---

## Deployment Options

### Option 1: GitHub Pages (Free, Easy)

1. **Push to GitHub** (follow steps above)

2. **Enable GitHub Pages**:
   - Go to repository settings
   - Scroll to "Pages" section
   - Source: Select "main" branch
   - Folder: Select "/ (root)"
   - Click "Save"

3. **Access your site**:
   - URL: `https://YOUR_USERNAME.github.io/jsl-cto-dashboard/`
   - Wait 1-2 minutes for deployment

4. **Update**:
   - Simply push changes to GitHub
   - Site auto-updates in 1-2 minutes

---

### Option 2: Netlify (Free, Advanced Features)

1. **Sign up** at https://www.netlify.com

2. **Deploy**:
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider (GitHub, GitLab, Bitbucket)
   - Authorize Netlify
   - Select `jsl-cto-dashboard` repository
   - Click "Deploy site"

3. **Configure**:
   - Build command: Leave empty (static site)
   - Publish directory: Leave empty or "/"
   - Click "Deploy"

4. **Custom domain** (optional):
   - Go to "Domain settings"
   - Add your custom domain

5. **Auto-deploy**:
   - Every push to main branch auto-deploys

---

### Option 3: Vercel (Free, Fast)

1. **Sign up** at https://vercel.com

2. **Import project**:
   - Click "New Project"
   - Import your Git repository
   - Select `jsl-cto-dashboard`

3. **Configure**:
   - Framework Preset: "Other"
   - Root Directory: ./
   - Build Command: Leave empty
   - Output Directory: Leave empty

4. **Deploy**:
   - Click "Deploy"
   - Site goes live in seconds

5. **Auto-deploy**:
   - Pushes to main branch auto-deploy

---

### Option 4: Your Own Server

1. **Upload files**:
   - Use FTP/SFTP client (FileZilla, Cyberduck)
   - Upload all project files to server

2. **Or use Git**:
   ```bash
   # On your server
   cd /var/www/html/
   git clone https://github.com/YOUR_USERNAME/jsl-cto-dashboard.git
   ```

3. **Update**:
   ```bash
   cd /var/www/html/jsl-cto-dashboard
   git pull origin main
   ```

---

## Project Structure

```
jsl-cto-dashboard/
├── index.html           # Main application file
├── css/
│   └── style.css       # All styles
├── js/
│   └── app.js          # Application logic
├── images/
│   └── jsl-logo.png    # JSL company logo
├── README.md           # Project documentation
└── DEPLOYMENT.md       # This file
```

---

## Troubleshooting

### Issue: API Calls Not Working

**Problem**: Error messages like "Failed to fetch" or "CORS error"

**Solution**:
- Don't open HTML directly (double-click)
- Use a local server (Python, Node.js, or Live Server)
- Check browser console for specific errors

---

### Issue: Data Not Persisting

**Problem**: Data disappears after refresh

**Solution**:
- This app uses a backend API for data storage
- Ensure you're connected to the internet
- Check browser console for API errors
- Verify API endpoint is accessible

---

### Issue: Git Push Rejected

**Problem**: `git push` fails with "rejected" error

**Solution**:
```bash
# Pull latest changes first
git pull origin main

# Resolve any conflicts if needed
# Then push again
git push origin main
```

---

### Issue: Port Already in Use

**Problem**: "Port 8000 is already in use"

**Solutions**:
1. **Use different port**:
   ```bash
   python3 -m http.server 8080
   ```

2. **Kill existing process**:
   
   **Mac/Linux**:
   ```bash
   lsof -ti:8000 | xargs kill -9
   ```
   
   **Windows**:
   ```bash
   netstat -ano | findstr :8000
   taskkill /PID <PID> /F
   ```

---

### Issue: Changes Not Showing

**Problem**: Updates not visible in browser

**Solution**:
1. **Hard refresh**:
   - Windows/Linux: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

2. **Clear cache**:
   - Open browser DevTools (F12)
   - Right-click refresh button
   - Select "Empty Cache and Hard Reload"

3. **Check file saved**:
   - Ensure you saved the file after editing

---

## Support

For issues or questions:
- Check browser console (F12) for errors
- Review this guide carefully
- Check that all files are present
- Ensure proper file permissions on server

---

## Security Notes

- Never commit sensitive data (API keys, passwords) to Git
- Use environment variables for sensitive configuration
- Add sensitive files to `.gitignore`
- Review code before pushing to public repositories

---

**Last Updated**: 2026-01-07  
**Version**: 1.0.0
