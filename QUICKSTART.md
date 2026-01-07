# 🚀 Quick Start Guide - JSL CTO Dashboard

Get your dashboard up and running in 3 minutes!

## Step 1: Run Locally (Choose One Method)

### Option A: Python (Mac/Linux - Recommended)
```bash
cd jsl-cto-dashboard
python3 -m http.server 8000
```
Open browser: `http://localhost:8000`

### Option B: Node.js
```bash
cd jsl-cto-dashboard
npx http-server -p 8000
```
Open browser: `http://localhost:8000`

### Option C: VS Code
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

---

## Step 2: Upload to Git Repository

### GitHub
```bash
# Initialize Git
git init
git add .
git commit -m "Initial commit: JSL CTO Dashboard"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/jsl-cto-dashboard.git
git branch -M main
git push -u origin main
```

### GitLab
```bash
# Same as above, but use GitLab URL:
git remote add origin https://gitlab.com/YOUR_USERNAME/jsl-cto-dashboard.git
git branch -M main
git push -u origin main
```

---

## Step 3: Use the Dashboard

1. **Add Team Members**:
   - Click "Add Team Member"
   - Fill in Name, Role, Team
   - Click "Add"

2. **Add Tasks**:
   - Click "Add Task"
   - Select team member
   - Enter task details and hours
   - Click "Add"

3. **View Reports**:
   - Check summary cards for overview
   - Review charts for visual analysis
   - Use search/filter in tables

---

## 🌐 Deploy Online (Optional)

### GitHub Pages (Easiest)
1. Push to GitHub (see Step 2)
2. Go to repo Settings → Pages
3. Source: main branch, / (root)
4. Save
5. Access at: `https://YOUR_USERNAME.github.io/jsl-cto-dashboard/`

### Netlify (Advanced)
1. Sign up at netlify.com
2. "Import from Git"
3. Select your repository
4. Deploy!

---

## 📚 Need More Help?

- **Full Documentation**: See [README.md](README.md)
- **Deployment Details**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Troubleshooting**: Check DEPLOYMENT.md troubleshooting section

---

## ✅ Checklist

- [ ] Chose a local server method
- [ ] Application running at localhost
- [ ] Added first team member
- [ ] Added first task
- [ ] Dashboard showing data
- [ ] Initialized Git repository
- [ ] Pushed to remote repository (GitHub/GitLab)
- [ ] (Optional) Deployed online

---

**You're all set!** 🎉

The dashboard is now ready to use for tracking your team's workload.
