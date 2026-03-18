// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Dropdown for mobile
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // Scroll to top button
    createScrollTopButton();

    // Initialize animations
    initAnimations();

    // Load dynamic content
    loadLatestResources();
});

// Modal Functions
function openModal(type) {
    const modal = document.getElementById('authModal');
    modal.style.display = 'block';
    switchTab(type);
}

function closeModal() {
    const modal = document.getElementById('authModal');
    modal.style.display = 'none';
}

function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(t => t.classList.remove('active'));
    forms.forEach(f => f.classList.remove('active'));
    
    if (tab === 'login') {
        tabs[0].classList.add('active');
        document.getElementById('loginForm').classList.add('active');
    } else {
        tabs[1].classList.add('active');
        document.getElementById('registerForm').classList.add('active');
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = e.target.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Logging in...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Get form data
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Here you would typically make an API call to your backend
        console.log('Login attempt:', data);
        
        // Show success message
        showAlert('Login successful! Redirecting...', 'success');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Close modal after 2 seconds
        setTimeout(() => {
            closeModal();
            // Redirect to dashboard based on role
            if (data.role === 'student') {
                window.location.href = 'pages/student-dashboard.html';
            } else if (data.role === 'lecturer') {
                window.location.href = 'pages/lecturer-dashboard.html';
            } else if (data.role === 'admin') {
                window.location.href = 'pages/admin-dashboard.html';
            }
        }, 2000);
    }, 1500);
}

// Handle Register
function handleRegister(e) {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = e.target.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Creating account...';
    submitBtn.disabled = true;
    
    // Get form data
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate passwords match
    if (data.password !== data['confirm-password']) {
        showAlert('Passwords do not match!', 'error');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    // Simulate API call
    setTimeout(() => {
        console.log('Registration attempt:', data);
        
        // Show success message
        showAlert('Registration successful! Please check your email to verify your account.', 'success');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Switch to login tab after 3 seconds
        setTimeout(() => {
            closeModal();
            setTimeout(() => {
                openModal('login');
            }, 300);
        }, 3000);
    }, 2000);
}

// Show Alert Message
function showAlert(message, type) {
    // Remove any existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    // Insert at top of modal
    const modalContent = document.querySelector('.modal-content');
    modalContent.insertBefore(alert, modalContent.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Create Scroll to Top Button
function createScrollTopButton() {
    const scrollBtn = document.createElement('div');
    scrollBtn.className = 'scroll-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize Animations
function initAnimations() {
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.card, .project-card, .club-card, .news-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial styles
    const elements = document.querySelectorAll('.card, .project-card, .club-card, .news-item');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Run on load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
}

// Load Latest Resources
function loadLatestResources() {
    // This would typically fetch from an API
    const resources = [
        {
            title: 'Introduction to Programming Notes',
            type: 'notes',
            course: 'CS101',
            date: '2024-03-10'
        },
        {
            title: 'Database Systems Past Paper',
            type: 'past_paper',
            course: 'CS202',
            date: '2024-03-08'
        },
        {
            title: 'Web Development Assignment 3',
            type: 'assignment',
            course: 'CS305',
            date: '2024-03-05'
        }
    ];
    
    // Update the resources section if it exists
    const resourcesSection = document.querySelector('.latest-resources');
    if (resourcesSection) {
        // Populate with data
        console.log('Latest resources loaded:', resources);
    }
}

// Search Functionality
function searchContent(query) {
    if (!query || query.length < 3) return;
    
    console.log('Searching for:', query);
    
    // This would typically make an API call
    // For demo, we'll just show an alert
    showAlert(`Searching for "${query}"... Results will appear here.`, 'info');
}

// Handle Form Submissions
document.addEventListener('submit', function(e) {
    if (e.target.classList.contains('newsletter-form')) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Validate email
        if (!isValidEmail(email)) {
            showAlert('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show success message
        showAlert('Thank you for subscribing to our newsletter!', 'success');
        e.target.reset();
    }
});

// Email Validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Load More Content (Infinite Scroll)
let page = 1;
window.addEventListener('scroll', function() {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
        // Load more content
        page++;
        console.log('Loading more content, page:', page);
        
        // This would typically fetch more data from an API
        loadMoreContent(page);
    }
});

function loadMoreContent(page) {
    // Simulate loading more projects
    const projectsSection = document.querySelector('.project-showcase');
    if (projectsSection && page <= 3) {
        // Add loading indicator
        const loading = document.createElement('div');
        loading.className = 'loading';
        loading.style.margin = '20px auto';
        projectsSection.appendChild(loading);
        
        setTimeout(() => {
            loading.remove();
            
            // Add new content
            const newProject = document.createElement('div');
            newProject.className = 'project-card';
            newProject.innerHTML = `
                <img src="assets/images/project${page + 3}.jpg" alt="New Project">
                <div class="project-info">
                    <h3>New Student Project ${page}</h3>
                    <p>By Student Name</p>
                    <p class="project-desc">Description of the amazing project created by our students.</p>
                    <a href="#" class="btn-view">View Project</a>
                </div>
            `;
            projectsSection.appendChild(newProject);
        }, 1500);
    }
}

// Theme Switcher (Optional)
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add search functionality
    addSearchFeature();
    
    // Add notification badge
    addNotificationBadge();
    
    // Check authentication status
    checkAuthStatus();
});

// Add Search Feature
function addSearchFeature() {
    const navbar = document.querySelector('.navbar .container');
    if (navbar) {
        const searchBtn = document.createElement('div');
        searchBtn.className = 'search-btn';
        searchBtn.innerHTML = '<i class="fas fa-search"></i>';
        searchBtn.style.cursor = 'pointer';
        searchBtn.style.marginLeft = '15px';
        
        searchBtn.addEventListener('click', function() {
            const searchQuery = prompt('Enter your search term:');
            if (searchQuery) {
                searchContent(searchQuery);
            }
        });
        
        navbar.appendChild(searchBtn);
    }
}

// Add Notification Badge
function addNotificationBadge() {
    // This would typically check for unread notifications
    const hasNotifications = Math.random() > 0.5;
    
    if (hasNotifications) {
        const studentLinks = document.querySelector('.student-links');
        if (studentLinks) {
            const notificationBadge = document.createElement('span');
            notificationBadge.className = 'notification-badge';
            notificationBadge.textContent = '2';
            notificationBadge.style.cssText = `
                background: var(--secondary-color);
                color: white;
                border-radius: 50%;
                padding: 2px 6px;
                font-size: 0.7rem;
                margin-left: 5px;
            `;
            studentLinks.appendChild(notificationBadge);
        }
    }
}

// Check Authentication Status
function checkAuthStatus() {
    // This would typically check for a valid session/token
    const isLoggedIn = false; // Change based on actual auth status
    
    if (isLoggedIn) {
        // Update UI for logged in user
        const authButtons = document.querySelector('.auth-buttons');
        if (authButtons) {
            authButtons.innerHTML = `
                <a href="#" class="btn-profile"><i class="fas fa-user"></i> Profile</a>
                <a href="#" class="btn-logout" onclick="logout()">Logout</a>
            `;
        }
    }
}

// Logout Function
function logout() {
    // Clear session/token
    console.log('Logging out...');
    
    // Redirect to home
    window.location.href = 'index.html';
}

// Handle File Uploads
function handleFileUpload(file, type) {
    return new Promise((resolve, reject) => {
        // Validate file
        const allowedTypes = {
            'notes': ['.pdf', '.doc', '.docx', '.txt'],
            'project': ['.pdf', '.zip', '.rar'],
            'image': ['.jpg', '.jpeg', '.png', '.gif']
        };
        
        const fileExt = '.' + file.name.split('.').pop().toLowerCase();
        const allowed = allowedTypes[type] || [];
        
        if (!allowed.includes(fileExt)) {
            reject(new Error(`File type not allowed. Allowed types: ${allowed.join(', ')}`));
            return;
        }
        
        // Check file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            reject(new Error('File size must be less than 10MB'));
            return;
        }
        
        // Simulate upload
        console.log('Uploading file:', file.name);
        
        setTimeout(() => {
            resolve({
                success: true,
                url: 'uploads/' + file.name,
                message: 'File uploaded successfully'
            });
        }, 2000);
    });
}

// Export functions for use in other pages
window.bugemaIT = {
    showAlert,
    handleLogin,
    handleRegister,
    searchContent,
    handleFileUpload,
    logout
};