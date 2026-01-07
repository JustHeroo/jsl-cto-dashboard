# JSL - CTO Dashboard

A modern, responsive team workload management dashboard for tracking developer and data scientist productivity across multiple independent teams.

![JSL Logo](images/jsl-logo.png)

## 🎯 Project Purpose

This application was developed for internal project managers to easily track the workload of developers and data scientists working across different teams, enabling efficient reporting to upper management without requiring detailed task breakdowns.

## ✨ Features

### Completed Features

#### 1. **Team Member Management**
- ✅ Add team members (Name, Role, Team information)
- ✅ Delete team members
- ✅ View detailed member information
- ✅ Search and filter team members
- ✅ Active/Inactive status tracking

#### 2. **Task Management**
- ✅ Add tasks (Name, start/end date, hours spent)
- ✅ Edit and update tasks
- ✅ Delete tasks
- ✅ Task status tracking (Active, Completed, Paused)
- ✅ Search and filter by status

#### 3. **Workload Tracking**
- ✅ Automatic workload calculation based on 40-hour work week
- ✅ Total hours spent per person
- ✅ Workload ratio calculation (%)
- ✅ Visual progress bars for instant status
- ✅ Color coding:
  - 🟢 Green: 0-50% (Low load)
  - 🟡 Orange: 51-80% (Medium load)
  - 🔴 Red: 81-100%+ (High load)

#### 4. **Dashboard and Reporting**
- ✅ Summary cards:
  - Total team members
  - Active tasks count
  - Total hours spent
  - Average workload (%)
- ✅ Interactive charts:
  - Workload distribution by team member (Bar chart)
  - Task status distribution (Doughnut chart)
- ✅ Detailed tables:
  - Team members table (workload, active task count)
  - Tasks table (all details)

#### 5. **User Experience**
- ✅ Modern and responsive design
- ✅ Mobile-friendly interface
- ✅ Modal popups for easy adding/editing
- ✅ Real-time notifications (success/error messages)
- ✅ Search and filtering capabilities
- ✅ Icon-rich visual design

## 📊 Data Model

### Team Members
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique identifier |
| name | text | Team member's name |
| role | text | Role (Developer, Data Scientist, etc.) |
| team | text | Team name |
| status | text | Status (Active/Inactive) |

### Tasks
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique identifier |
| task_name | text | Task name |
| team_member_id | text | Associated team member ID |
| start_date | datetime | Start date |
| end_date | datetime | End date |
| hours_spent | number | Hours spent |
| status | text | Status (Active/Completed/Paused) |

## 🚀 Getting Started

### Quick Start

1. **Open the application**: Open `index.html` in your browser
2. **Add team members**: Click "Add Team Member" to create your team
3. **Assign tasks**: Click "Add Task" to assign work to team members
4. **Track workload**: Monitor workload from the dashboard

### Detailed Instructions

#### Adding Team Members

1. Click "Add Team Member" button
2. Fill in the required information:
   - Name
   - Role
   - Team
3. Click "Add"

#### Adding Tasks

1. Click "Add Task" button
2. Fill in task details:
   - Task name
   - Team member selection
   - Start date
   - End date (optional)
   - Hours spent
   - Status
3. Click "Add"

#### Workload Calculation

The system automatically calculates for each team member:
- Total hours from active tasks
- Percentage ratio based on 40-hour work week
- Visual progress bar representation

#### Reporting

- View general status from summary cards
- Analyze detailed data from charts
- Filter and search tables
- Click member details for individual reports

## 📱 Responsive Design

The application works seamlessly on all devices:
- 💻 Desktop (1400px+)
- 📱 Tablet (768px - 1400px)
- 📱 Mobile (<768px)

## 🎨 Technologies

- **HTML5**: Semantic structure
- **CSS3**: Modern styling and animations
- **JavaScript (ES6+)**: Functionality and API integration
- **Chart.js**: Data visualization
- **Font Awesome**: Icons
- **Google Fonts (Inter)**: Typography
- **RESTful Table API**: Data persistence

## 🔗 API Endpoints

### Team Members
- `GET tables/team_members` - List all team members
- `POST tables/team_members` - Add new team member
- `DELETE tables/team_members/{id}` - Delete team member

### Tasks
- `GET tables/tasks` - List all tasks
- `POST tables/tasks` - Add new task
- `PUT tables/tasks/{id}` - Update task
- `DELETE tables/tasks/{id}` - Delete task

## 💡 Usage Tips

1. **Workload Balance**: Before assigning new tasks to members in the red zone (80%+), review their existing tasks.

2. **Completed Tasks**: Mark finished tasks as "Completed" to remove them from active workload calculations.

3. **Regular Updates**: Update task hours regularly to keep reports current.

4. **Team-Based Filtering**: Use search boxes to quickly find specific teams or individuals.

5. **Charts**: Charts display top 10 members; view full lists in the tables.

## 🎯 Use Cases

### Scenario 1: Weekly Management Report
1. Open the dashboard
2. Review general status from summary cards
3. Identify most loaded individuals from workload chart
4. View details for relevant team members

### Scenario 2: New Task Assignment
1. Check workload table
2. Identify team member with appropriate capacity
3. Create new task with "Add Task"
4. Observe changes in dashboard

### Scenario 3: Task Tracking
1. Open "All Tasks" table
2. Use status filter to view active tasks
3. Update task information as needed
4. Mark completed tasks as "Completed"

## 📂 File Structure

```
jsl-cto-dashboard/
├── index.html              # Main application page
├── css/
│   └── style.css          # All styles
├── js/
│   └── app.js             # Application logic
├── images/
│   └── jsl-logo.png       # JSL company logo
├── README.md              # This file
└── DEPLOYMENT.md          # Deployment guide
```

## 🚀 Deployment

### Running Locally

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions on:
- Running the app locally
- Setting up Git repository
- Deploying to GitHub, GitLab, or Bitbucket
- Publishing to GitHub Pages, Netlify, or Vercel

### Quick Local Setup

**Using Python**:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

**Using Node.js**:
```bash
npx http-server -p 8000
```

## 📈 Future Enhancements

- [ ] Excel/PDF export functionality
- [ ] Weekly/monthly comparative reports
- [ ] Automated email reporting
- [ ] Task priority levels
- [ ] Timeline view (Gantt chart)
- [ ] Team member performance metrics
- [ ] Task dependencies
- [ ] Notification system (overload warnings)
- [ ] Historical data archiving
- [ ] Multi-language support
- [ ] Dark mode

## 🔒 Data Security

- All data is securely stored in the project database
- Confirmation prompts for delete operations
- Automatic backup to prevent data loss
- No sensitive data stored in frontend

## 🤝 Contributing

This is an internal project. For suggestions or issues:
1. Create an issue in the repository
2. Submit a pull request with proposed changes
3. Contact the project manager

## 📝 License

This project is for internal use within John Snow Labs.

## 👥 Credits

**Developed for**: John Snow Labs (JSL)  
**Purpose**: CTO Dashboard for Team Workload Management  
**Target Users**: Internal Project Managers

---

## 📞 Support

For questions or issues:
- Check the [DEPLOYMENT.md](DEPLOYMENT.md) guide
- Review browser console (F12) for errors
- Contact your project manager
- Create an issue in the repository

---

## 🔄 Version History

### Version 1.0.0 (2026-01-07)
- ✅ Initial release
- ✅ Team member management
- ✅ Task management
- ✅ Workload tracking and visualization
- ✅ Interactive dashboard
- ✅ Responsive design
- ✅ JSL branding integration

---

**Development Date**: 2026-01-07  
**Version**: 1.0.0  
**Status**: Production Ready ✅

---

Made with ❤️ for John Snow Labs
