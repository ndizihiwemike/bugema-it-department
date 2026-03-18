// Student Dashboard Features (js/dashboard.js)

class StudentDashboard {
    constructor() {
        this.loadDashboardData();
        this.initCharts();
        this.setupEventListeners();
    }

    async loadDashboardData() {
        try {
            // Fetch student data
            const response = await fetch('/api/student/dashboard');
            const data = await response.json();
            
            this.updateProfile(data.profile);
            this.updateCourses(data.courses);
            this.updateProjects(data.projects);
            this.updateNotifications(data.notifications);
            this.updateUpcomingEvents(data.events);
        } catch (error) {
            console.error('Error loading dashboard:', error);
        }
    }

    updateProfile(profile) {
        document.getElementById('student-name').textContent = profile.name;
        document.getElementById('student-id').textContent = profile.student_id;
        document.getElementById('student-year').textContent = `Year ${profile.year_of_study}`;
        document.getElementById('student-avatar').src = profile.photo || '../assets/images/default-avatar.png';
    }

    updateCourses(courses) {
        const container = document.getElementById('enrolled-courses');
        if (!container) return;

        container.innerHTML = courses.map(course => `
            <div class="course-card">
                <h3>${course.code}: ${course.name}</h3>
                <p>Lecturer: ${course.lecturer}</p>
                <div class="progress-bar">
                    <div class="progress" style="width: ${course.progress}%"></div>
                </div>
                <span class="progress-text">${course.progress}% Complete</span>
            </div>
        `).join('');
    }

    updateProjects(projects) {
        const container = document.getElementById('my-projects');
        if (!container) return;

        container.innerHTML = projects.map(project => `
            <div class="project-item">
                <h4>${project.title}</h4>
                <span class="status ${project.status}">${project.status}</span>
                <p>${project.description.substring(0, 100)}...</p>
                <div class="project-actions">
                    <a href="${project.github}" target="_blank"><i class="fab fa-github"></i></a>
                    <a href="${project.demo}" target="_blank"><i class="fas fa-external-link-alt"></i></a>
                </div>
            </div>
        `).join('');
    }

    updateNotifications(notifications) {
        const container = document.getElementById('notification-list');
        if (!container) return;

        container.innerHTML = notifications.map(notif => `
            <div class="notification-item ${notif.is_read ? '' : 'unread'}">
                <i class="fas ${notif.icon}"></i>
                <div class="notification-content">
                    <p>${notif.message}</p>
                    <small>${this.timeAgo(notif.created_at)}</small>
                </div>
            </div>
        `).join('');

        // Update notification badge
        const unreadCount = notifications.filter(n => !n.is_read).length;
        document.getElementById('notification-badge').textContent = unreadCount;
    }

    updateUpcomingEvents(events) {
        const container = document.getElementById('upcoming-events');
        if (!container) return;

        container.innerHTML = events.map(event => `
            <div class="event-item-small">
                <div class="event-date">
                    <span class="day">${new Date(event.date).getDate()}</span>
                    <span class="month">${new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                </div>
                <div class="event-details">
                    <h4>${event.title}</h4>
                    <p><i class="fas fa-clock"></i> ${event.time}</p>
                </div>
            </div>
        `).join('');
    }

    initCharts() {
        // Course progress chart
        const ctx = document.getElementById('progress-chart');
        if (ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Completed', 'In Progress', 'Not Started'],
                    datasets: [{
                        data: [30, 45, 25],
                        backgroundColor: ['#27ae60', '#3498db', '#e74c3c']
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    }

    setupEventListeners() {
        // File upload for projects
        document.getElementById('upload-project')?.addEventListener('change', (e) => {
            this.handleProjectUpload(e.target.files[0]);
        });

        // Quick actions
        document.querySelectorAll('.quick-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(e.target.dataset.action);
            });
        });
    }

    async handleProjectUpload(file) {
        try {
            const result = await window.bugemaIT.handleFileUpload(file, 'project');
            window.bugemaIT.showAlert('Project uploaded successfully!', 'success');
        } catch (error) {
            window.bugemaIT.showAlert(error.message, 'error');
        }
    }

    handleQuickAction(action) {
        switch(action) {
            case 'new-project':
                window.location.href = 'projects/new.html';
                break;
            case 'view-resources':
                window.location.href = '../resources.html';
                break;
            case 'join-event':
                window.location.href = '../events.html';
                break;
            case 'create-ticket':
                window.location.href = '../helpdesk.html?new';
                break;
        }
    }

    timeAgo(date) {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };

        for (let [unit, secondsInUnit] of Object.entries(intervals)) {
            const interval = Math.floor(seconds / secondsInUnit);
            if (interval >= 1) {
                return interval + ' ' + unit + (interval === 1 ? '' : 's') + ' ago';
            }
        }
        return 'just now';
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('student-dashboard')) {
        new StudentDashboard();
    }
});

// Forum Features (js/forum.js)
class ForumManager {
    constructor() {
        this.currentPage = 1;
        this.loadCategories();
        this.setupSearch();
    }

    async loadCategories() {
        const response = await fetch('/api/forum/categories');
        const categories = await response.json();
        
        const container = document.getElementById('forum-categories');
        if (container) {
            container.innerHTML = categories.map(cat => `
                <div class="category-card" onclick="location.href='forum/category/${cat.id}'">
                    <i class="fas ${cat.icon}"></i>
                    <h3>${cat.name}</h3>
                    <p>${cat.description}</p>
                    <div class="stats">
                        <span>${cat.topics} Topics</span>
                        <span>${cat.posts} Posts</span>
                    </div>
                </div>
            `).join('');
        }
    }

    setupSearch() {
        const searchInput = document.getElementById('forum-search');
        if (searchInput) {
            searchInput.addEventListener('input', debounce((e) => {
                this.searchTopics(e.target.value);
            }, 500));
        }
    }

    async searchTopics(query) {
        if (query.length < 3) return;

        const response = await fetch(`/api/forum/search?q=${query}`);
        const results = await response.json();
        
        this.displaySearchResults(results);
    }

    displaySearchResults(results) {
        const container = document.getElementById('search-results');
        if (!container) return;

        if (results.length === 0) {
            container.innerHTML = '<p class="no-results">No topics found</p>';
            return;
        }

        container.innerHTML = results.map(topic => `
            <div class="search-result-item">
                <h4><a href="forum/topic/${topic.id}">${topic.title}</a></h4>
                <p>${topic.excerpt}</p>
                <div class="meta">
                    <span>By ${topic.author}</span>
                    <span>${topic.replies} replies</span>
                    <span>${topic.views} views</span>
                </div>
            </div>
        `).join('');
    }
}

// Helper function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}