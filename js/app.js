// Global variables
let teamMembers = [];
let tasks = [];
let workloadChart = null;
let statusChart = null;

// Initialize application
document.addEventListener('DOMContentLoaded', async () => {
    await loadData();
    renderDashboard();
});

// Load data from API
async function loadData() {
    try {
        // Load team members
        const membersResponse = await fetch('tables/team_members?limit=1000');
        const membersData = await membersResponse.json();
        teamMembers = membersData.data || [];

        // Load tasks
        const tasksResponse = await fetch('tables/tasks?limit=1000');
        const tasksData = await tasksResponse.json();
        tasks = tasksData.data || [];

        console.log('Data loaded successfully');
    } catch (error) {
        console.error('Error loading data:', error);
        showNotification('Error loading data', 'error');
    }
}

// Render complete dashboard
function renderDashboard() {
    updateSummaryCards();
    renderMembersTable();
    renderTasksTable();
    renderCharts();
    populateMemberSelects();
}

// Update summary cards
function updateSummaryCards() {
    // Total team members
    const activeMembers = teamMembers.filter(m => m.status === 'Active').length;
    document.getElementById('totalMembers').textContent = activeMembers;

    // Active tasks
    const activeTasks = tasks.filter(t => t.status === 'Active').length;
    document.getElementById('activeTasks').textContent = activeTasks;

    // Total hours
    const totalHours = tasks.reduce((sum, task) => sum + (parseFloat(task.hours_spent) || 0), 0);
    document.getElementById('totalHours').textContent = Math.round(totalHours);

    // Average workload
    const avgWorkload = calculateAverageWorkload();
    document.getElementById('avgWorkload').textContent = avgWorkload + '%';
}

// Calculate average workload across all team members
function calculateAverageWorkload() {
    if (teamMembers.length === 0) return 0;

    const workloads = teamMembers
        .filter(m => m.status === 'Active')
        .map(member => {
            const memberTasks = tasks.filter(t => 
                t.team_member_id === member.id && 
                t.status === 'Active'
            );
            const totalHours = memberTasks.reduce((sum, task) => 
                sum + (parseFloat(task.hours_spent) || 0), 0
            );
            return (totalHours / 40) * 100; // 40 hours per week
        });

    if (workloads.length === 0) return 0;
    
    const avg = workloads.reduce((sum, w) => sum + w, 0) / workloads.length;
    return Math.round(avg);
}

// Render team members table
function renderMembersTable() {
    const tbody = document.getElementById('membersTableBody');
    
    if (teamMembers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <i class="fas fa-users"></i>
                    <p>No team members added yet</p>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = teamMembers.map(member => {
        const memberTasks = tasks.filter(t => t.team_member_id === member.id);
        const activeTasks = memberTasks.filter(t => t.status === 'Active');
        const totalHours = activeTasks.reduce((sum, task) => 
            sum + (parseFloat(task.hours_spent) || 0), 0
        );
        const workloadPercent = Math.round((totalHours / 40) * 100);
        
        const progressClass = workloadPercent <= 50 ? 'progress-low' : 
                            workloadPercent <= 80 ? 'progress-medium' : 'progress-high';
        
        const statusClass = member.status === 'Active' ? 'status-active' : 'status-inactive';
        
        return `
            <tr>
                <td><strong>${member.name}</strong></td>
                <td>${member.role}</td>
                <td>${member.team}</td>
                <td>${activeTasks.length}</td>
                <td>
                    <div style="min-width: 150px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                            <span style="font-size: 0.75rem; color: var(--text-secondary);">${Math.round(totalHours)}h / 40h</span>
                            <span style="font-size: 0.75rem; font-weight: 600;">${workloadPercent}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill ${progressClass}" style="width: ${Math.min(workloadPercent, 100)}%"></div>
                        </div>
                    </div>
                </td>
                <td><span class="status-badge ${statusClass}">${member.status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="viewMemberDetails('${member.id}')" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteMember('${member.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Render tasks table
function renderTasksTable() {
    const tbody = document.getElementById('tasksTableBody');
    
    if (tasks.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-tasks"></i>
                    <p>No tasks added yet</p>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = tasks.map(task => {
        const member = teamMembers.find(m => m.id === task.team_member_id);
        const memberName = member ? member.name : 'Unknown';
        
        const hours = parseFloat(task.hours_spent) || 0;
        const workloadPercent = Math.round((hours / 40) * 100);
        
        const statusClass = task.status === 'Active' ? 'status-active' : 
                          task.status === 'Completed' ? 'status-completed' : 'status-paused';
        
        const startDate = task.start_date ? new Date(task.start_date).toLocaleDateString('en-US') : '-';
        const endDate = task.end_date ? new Date(task.end_date).toLocaleDateString('en-US') : '-';
        
        return `
            <tr>
                <td><strong>${task.task_name}</strong></td>
                <td>${memberName}</td>
                <td>${startDate}</td>
                <td>${endDate}</td>
                <td>${hours.toFixed(1)}h</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-weight: 600; min-width: 45px;">${workloadPercent}%</span>
                        <div class="progress-bar" style="flex: 1;">
                            <div class="progress-fill progress-medium" style="width: ${Math.min(workloadPercent, 100)}%"></div>
                        </div>
                    </div>
                </td>
                <td><span class="status-badge ${statusClass}">${task.status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="editTask('${task.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteTask('${task.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Render charts
function renderCharts() {
    renderWorkloadChart();
    renderStatusChart();
}

// Render workload chart
function renderWorkloadChart() {
    const ctx = document.getElementById('workloadChart');
    
    // Prepare data
    const chartData = teamMembers
        .filter(m => m.status === 'Active')
        .map(member => {
            const memberTasks = tasks.filter(t => 
                t.team_member_id === member.id && 
                t.status === 'Active'
            );
            const totalHours = memberTasks.reduce((sum, task) => 
                sum + (parseFloat(task.hours_spent) || 0), 0
            );
            return {
                name: member.name,
                hours: totalHours,
                percent: Math.round((totalHours / 40) * 100)
            };
        })
        .sort((a, b) => b.hours - a.hours)
        .slice(0, 10); // Top 10

    if (workloadChart) {
        workloadChart.destroy();
    }

    workloadChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: chartData.map(d => d.name),
            datasets: [{
                label: 'Workload (%)',
                data: chartData.map(d => d.percent),
                backgroundColor: chartData.map(d => {
                    if (d.percent <= 50) return 'rgba(16, 185, 129, 0.8)';
                    if (d.percent <= 80) return 'rgba(245, 158, 11, 0.8)';
                    return 'rgba(239, 68, 68, 0.8)';
                }),
                borderColor: chartData.map(d => {
                    if (d.percent <= 50) return 'rgb(16, 185, 129)';
                    if (d.percent <= 80) return 'rgb(245, 158, 11)';
                    return 'rgb(239, 68, 68)';
                }),
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const index = context.dataIndex;
                            const hours = chartData[index].hours;
                            const percent = context.parsed.y;
                            return `${hours.toFixed(1)}h (${percent}%)`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Render status chart
function renderStatusChart() {
    const ctx = document.getElementById('statusChart');
    
    // Count tasks by status
    const statusCounts = {
        Active: tasks.filter(t => t.status === 'Active').length,
        Completed: tasks.filter(t => t.status === 'Completed').length,
        Paused: tasks.filter(t => t.status === 'Paused').length
    };

    if (statusChart) {
        statusChart.destroy();
    }

    statusChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Active', 'Completed', 'Paused'],
            datasets: [{
                data: [statusCounts.Active, statusCounts.Completed, statusCounts.Paused],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(245, 158, 11, 0.8)'
                ],
                borderColor: [
                    'rgb(16, 185, 129)',
                    'rgb(59, 130, 246)',
                    'rgb(245, 158, 11)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percent = total > 0 ? Math.round((value / total) * 100) : 0;
                            return `${label}: ${value} (${percent}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Modal functions
function showAddMemberModal() {
    document.getElementById('addMemberModal').style.display = 'block';
}

function showAddTaskModal() {
    document.getElementById('addTaskModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    // Reset forms
    if (modalId === 'addMemberModal') {
        document.getElementById('addMemberForm').reset();
    } else if (modalId === 'addTaskModal') {
        document.getElementById('addTaskForm').reset();
    } else if (modalId === 'editTaskModal') {
        document.getElementById('editTaskForm').reset();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Add team member
async function addMember(event) {
    event.preventDefault();
    
    const memberData = {
        name: document.getElementById('memberName').value,
        role: document.getElementById('memberRole').value,
        team: document.getElementById('memberTeam').value,
        status: 'Active'
    };

    try {
        const response = await fetch('tables/team_members', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(memberData)
        });

        if (response.ok) {
            const newMember = await response.json();
            teamMembers.push(newMember);
            renderDashboard();
            closeModal('addMemberModal');
            showNotification('Team member added successfully', 'success');
        } else {
            throw new Error('Failed to add member');
        }
    } catch (error) {
        console.error('Error adding member:', error);
        showNotification('Error adding team member', 'error');
    }
}

// Delete team member
async function deleteMember(memberId) {
    if (!confirm('Are you sure you want to delete this team member?')) {
        return;
    }

    try {
        const response = await fetch(`tables/team_members/${memberId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            teamMembers = teamMembers.filter(m => m.id !== memberId);
            // Also delete associated tasks
            const memberTasks = tasks.filter(t => t.team_member_id === memberId);
            for (const task of memberTasks) {
                await fetch(`tables/tasks/${task.id}`, { method: 'DELETE' });
            }
            tasks = tasks.filter(t => t.team_member_id !== memberId);
            
            renderDashboard();
            showNotification('Team member deleted successfully', 'success');
        } else {
            throw new Error('Failed to delete member');
        }
    } catch (error) {
        console.error('Error deleting member:', error);
        showNotification('Error deleting team member', 'error');
    }
}

// View member details
function viewMemberDetails(memberId) {
    const member = teamMembers.find(m => m.id === memberId);
    if (!member) return;

    const memberTasks = tasks.filter(t => t.team_member_id === memberId);
    const activeTasks = memberTasks.filter(t => t.status === 'Active');
    const completedTasks = memberTasks.filter(t => t.status === 'Completed');
    const totalHours = memberTasks.reduce((sum, task) => 
        sum + (parseFloat(task.hours_spent) || 0), 0
    );

    const details = `
Team Member: ${member.name}
Role: ${member.role}
Team: ${member.team}
Status: ${member.status}

Total Tasks: ${memberTasks.length}
Active Tasks: ${activeTasks.length}
Completed Tasks: ${completedTasks.length}
Total Hours Spent: ${totalHours.toFixed(1)}h
Weekly Workload: ${Math.round((totalHours / 40) * 100)}%

Active Tasks:
${activeTasks.length > 0 ? activeTasks.map(t => `- ${t.task_name} (${t.hours_spent}h)`).join('\n') : 'None'}
    `;

    alert(details);
}

// Populate member selects in task forms
function populateMemberSelects() {
    const taskMemberSelect = document.getElementById('taskMember');
    const editTaskMemberSelect = document.getElementById('editTaskMember');
    
    const options = teamMembers
        .filter(m => m.status === 'Active')
        .map(m => `<option value="${m.id}">${m.name} - ${m.role}</option>`)
        .join('');
    
    taskMemberSelect.innerHTML = '<option value="">Select</option>' + options;
    editTaskMemberSelect.innerHTML = '<option value="">Select</option>' + options;
}

// Add task
async function addTask(event) {
    event.preventDefault();
    
    const startDate = document.getElementById('taskStartDate').value;
    const endDate = document.getElementById('taskEndDate').value;
    
    const taskData = {
        task_name: document.getElementById('taskName').value,
        team_member_id: document.getElementById('taskMember').value,
        start_date: startDate ? new Date(startDate).getTime() : null,
        end_date: endDate ? new Date(endDate).getTime() : null,
        hours_spent: parseFloat(document.getElementById('taskHours').value),
        status: document.getElementById('taskStatus').value
    };

    try {
        const response = await fetch('tables/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (response.ok) {
            const newTask = await response.json();
            tasks.push(newTask);
            renderDashboard();
            closeModal('addTaskModal');
            showNotification('Task added successfully', 'success');
        } else {
            throw new Error('Failed to add task');
        }
    } catch (error) {
        console.error('Error adding task:', error);
        showNotification('Error adding task', 'error');
    }
}

// Edit task
function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    document.getElementById('editTaskId').value = task.id;
    document.getElementById('editTaskName').value = task.task_name;
    document.getElementById('editTaskMember').value = task.team_member_id;
    document.getElementById('editTaskStartDate').value = task.start_date ? 
        new Date(task.start_date).toISOString().split('T')[0] : '';
    document.getElementById('editTaskEndDate').value = task.end_date ? 
        new Date(task.end_date).toISOString().split('T')[0] : '';
    document.getElementById('editTaskHours').value = task.hours_spent;
    document.getElementById('editTaskStatus').value = task.status;

    document.getElementById('editTaskModal').style.display = 'block';
}

// Update task
async function updateTask(event) {
    event.preventDefault();
    
    const taskId = document.getElementById('editTaskId').value;
    const startDate = document.getElementById('editTaskStartDate').value;
    const endDate = document.getElementById('editTaskEndDate').value;
    
    const taskData = {
        task_name: document.getElementById('editTaskName').value,
        team_member_id: document.getElementById('editTaskMember').value,
        start_date: startDate ? new Date(startDate).getTime() : null,
        end_date: endDate ? new Date(endDate).getTime() : null,
        hours_spent: parseFloat(document.getElementById('editTaskHours').value),
        status: document.getElementById('editTaskStatus').value
    };

    try {
        const response = await fetch(`tables/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (response.ok) {
            const updatedTask = await response.json();
            const index = tasks.findIndex(t => t.id === taskId);
            if (index !== -1) {
                tasks[index] = updatedTask;
            }
            renderDashboard();
            closeModal('editTaskModal');
            showNotification('Task updated successfully', 'success');
        } else {
            throw new Error('Failed to update task');
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showNotification('Error updating task', 'error');
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`tables/tasks/${taskId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            tasks = tasks.filter(t => t.id !== taskId);
            renderDashboard();
            showNotification('Task deleted successfully', 'success');
        } else {
            throw new Error('Failed to delete task');
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showNotification('Error deleting task', 'error');
    }
}

// Filter members
function filterMembers() {
    const searchTerm = document.getElementById('searchMembers').value.toLowerCase();
    const rows = document.querySelectorAll('#membersTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Filter tasks
function filterTasks() {
    const searchTerm = document.getElementById('searchTasks').value.toLowerCase();
    const statusFilter = document.getElementById('filterStatus').value;
    const rows = document.querySelectorAll('#tasksTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const matchesSearch = text.includes(searchTerm);
        
        // Get task status from the row
        const statusBadge = row.querySelector('.status-badge');
        const taskStatus = statusBadge ? statusBadge.textContent.trim() : '';
        const matchesStatus = !statusFilter || taskStatus === statusFilter;
        
        row.style.display = (matchesSearch && matchesStatus) ? '' : 'none';
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
