
// ============================================================
// VEDHAI PREMIUM BOTTOM SHEET NAVIGATION - UPDATED
// With Full Section Switching & Sample Content
// ============================================================

console.log('🚀 Mobile Navigation with Section Switching Loading...');

function initMobileNav() {
    console.log('✓ Initializing mobile navigation with content switching');

    // Get elements
    const navItems = document.querySelectorAll('.mobile-nav-item');
    const sheetItems = document.querySelectorAll('.mobile-sheet-item');
    const menuSheet = document.querySelector('.mobile-menu-sheet');
    const sheetOverlay = document.querySelector('.mobile-sheet-overlay');
    const sheetClose = document.querySelector('.mobile-sheet-close');

    console.log('Elements found:', {
        navItems: navItems.length,
        sheetItems: sheetItems.length,
        menuSheet: !!menuSheet,
        overlay: !!sheetOverlay
    });

    // ============================================================
    // CONTENT DATA FOR EACH SECTION
    // ============================================================

    const sectionContent = {
        dashboard: {
            title: 'Welcome Back, Student! 🚀',
            content: `
                <div class="section-card">
                    <h2>Dashboard</h2>
                    <p>Welcome to your VedhAI Student Portal!</p>

                    <div class="stats-grid">
                        <div class="stat-box">
                            <div class="stat-number">0</div>
                            <div class="stat-label">Courses Completed</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number">0</div>
                            <div class="stat-label">Skills Mastered</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number">0</div>
                            <div class="stat-label">Projects Done</div>
                        </div>
                    </div>
                </div>
            `
        },
        courses: {
            title: 'My Courses',
            content: `
                <div class="section-card">
                    <h2>AI & Machine Learning Courses</h2>

                    <div class="course-item">
                        <h3>🤖 AI Fundamentals</h3>
                        <p>Master the basics of Artificial Intelligence</p>
                        <div class="progress-bar">
                            <div class="progress" style="width: 0%"></div>
                        </div>
                    </div>

                    <div class="course-item">
                        <h3>💬 Prompt Engineering</h3>
                        <p>Learn to craft effective prompts for AI models</p>
                        <div class="progress-bar">
                            <div class="progress" style="width: 0%"></div>
                        </div>
                    </div>

                    <div class="course-item">
                        <h3>🐍 Python for AI</h3>
                        <p>Master Python programming for AI/ML</p>
                        <div class="progress-bar">
                            <div class="progress" style="width: 0%"></div>
                        </div>
                    </div>
                </div>
            `
        },
        projects: {
            title: 'My Projects',
            content: `
                <div class="section-card">
                    <h2>Project Gallery</h2>
                    <p>Your AI/ML projects showcase</p>

                    <div class="project-item">
                        <h3>📊 Project #1</h3>
                        <p>Data Analysis with Pandas</p>
                        <span class="status">Pending</span>
                    </div>

                    <div class="project-item">
                        <h3>🤖 Project #2</h3>
                        <p>ML Model Building</p>
                        <span class="status">In Progress</span>
                    </div>

                    <div class="project-item">
                        <h3>🔮 Project #3</h3>
                        <p>AI Chatbot Development</p>
                        <span class="status">Planning</span>
                    </div>
                </div>
            `
        },
        profile: {
            title: 'My Profile',
            content: `
                <div class="section-card">
                    <h2>User Profile</h2>

                    <div class="profile-info">
                        <div class="profile-avatar">👤</div>
                        <div class="profile-details">
                            <p><strong>Name:</strong> Student User</p>
                            <p><strong>Email:</strong> student@vedhai.ai</p>
                            <p><strong>Member Since:</strong> 2025</p>
                            <p><strong>Rank:</strong> #47 Leaderboard</p>
                        </div>
                    </div>

                    <div class="profile-section">
                        <h3>Learning Stats</h3>
                        <p>⏱️ Total Hours: 24</p>
                        <p>📚 Courses Active: 3</p>
                        <p>✅ Completed: 0</p>
                    </div>
                </div>
            `
        },
        certificates: {
            title: 'Certificates',
            content: `
                <div class="section-card">
                    <h2>My Certificates 🏆</h2>

                    <div class="certificate-item">
                        <h3>🎓 AI Fundamentals Certificate</h3>
                        <p>Status: Locked - Complete course to unlock</p>
                    </div>

                    <div class="certificate-item">
                        <h3>🎓 Python for AI Certificate</h3>
                        <p>Status: Locked - Complete course to unlock</p>
                    </div>

                    <div class="certificate-item">
                        <h3>🎓 ML Expert Certificate</h3>
                        <p>Status: Locked - Complete course to unlock</p>
                    </div>
                </div>
            `
        },
        leaderboard: {
            title: 'Leaderboard',
            content: `
                <div class="section-card">
                    <h2>🥇 Leaderboard</h2>

                    <div class="leaderboard-item">
                        <div class="rank">1</div>
                        <div class="user">🌟 Top Student</div>
                        <div class="points">2,450 pts</div>
                    </div>

                    <div class="leaderboard-item">
                        <div class="rank">2</div>
                        <div class="user">🚀 Great Learner</div>
                        <div class="points">2,100 pts</div>
                    </div>

                    <div class="leaderboard-item active">
                        <div class="rank">47</div>
                        <div class="user">👤 You</div>
                        <div class="points">850 pts</div>
                    </div>
                </div>
            `
        },
        analytics: {
            title: 'Analytics',
            content: `
                <div class="section-card">
                    <h2>📈 Learning Analytics</h2>

                    <div class="analytics-item">
                        <div class="label">Weekly Activity</div>
                        <div class="chart-placeholder">📊 5 hours this week</div>
                    </div>

                    <div class="analytics-item">
                        <div class="label">Skills Growth</div>
                        <div class="chart-placeholder">📈 12% improvement</div>
                    </div>

                    <div class="analytics-item">
                        <div class="label">Most Active Time</div>
                        <div class="chart-placeholder">⏰ 7 PM - 9 PM</div>
                    </div>
                </div>
            `
        },
        settings: {
            title: 'Settings',
            content: `
                <div class="section-card">
                    <h2>⚙️ Settings</h2>

                    <div class="setting-item">
                        <label>
                            <input type="checkbox" checked> Notifications Enabled
                        </label>
                    </div>

                    <div class="setting-item">
                        <label>
                            <input type="checkbox" checked> Email Updates
                        </label>
                    </div>

                    <div class="setting-item">
                        <label>
                            <input type="checkbox"> Dark Mode
                        </label>
                    </div>

                    <button class="logout-btn">🚪 Logout</button>
                </div>
            `
        },
        help: {
            title: 'Help & Support',
            content: `
                <div class="section-card">
                    <h2>❓ Help & Support</h2>

                    <div class="faq-item">
                        <h3>How do I start a course?</h3>
                        <p>Click on any course from the Courses section and click "Start Learning"</p>
                    </div>

                    <div class="faq-item">
                        <h3>How do I submit a project?</h3>
                        <p>Go to Projects → Select project → Click Submit</p>
                    </div>

                    <div class="faq-item">
                        <h3>Where is my certificate?</h3>
                        <p>Complete a course to receive your certificate in the Certificates section</p>
                    </div>

                    <p style="margin-top: 20px; text-align: center; color: #999;">
                        📧 Email support: support@vedhai.ai<br>
                        💬 Chat support available 9 AM - 6 PM IST
                    </p>
                </div>
            `
        }
    };

    // ============================================================
    // GET OR CREATE MAIN CONTENT AREA
    // ============================================================

    function getMainContent() {
        let content = document.querySelector('[data-main-content]');
        if (!content) {
            content = document.querySelector('.main-content');
        }
        return content;
    }

    // ============================================================
    // SWITCH SECTION FUNCTION
    // ============================================================

    function switchSection(section) {
        console.log(`🔄 Switching to section: ${section}`);

        // Update active states in nav
        navItems.forEach(item => {
            item.classList.remove('active');
        });

        // Update active states in sheet
        sheetItems.forEach(item => {
            item.classList.remove('active');
        });

        // Set new active nav item
        const activeNavItem = document.querySelector(`.mobile-nav-item[data-section="${section}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
            console.log(`✓ Nav item active: ${section}`);
        }

        // Set new active sheet item
        const activeSheetItem = document.querySelector(`.mobile-sheet-item[data-section="${section}"]`);
        if (activeSheetItem) {
            activeSheetItem.classList.add('active');
        }

        // Show content
        const mainContent = getMainContent();
        if (mainContent) {
            // Hide all existing sections
            const sections = mainContent.querySelectorAll('[data-content-section]');
            sections.forEach(sec => {
                sec.style.display = 'none';
                sec.style.opacity = '0';
            });

            // Show active section
            let activeSection = mainContent.querySelector(`[data-content-section="${section}"]`);

            // If section doesn't exist, create it
            if (!activeSection) {
                activeSection = document.createElement('section');
                activeSection.setAttribute('data-content-section', section);
                mainContent.appendChild(activeSection);
            }

            // Insert content
            activeSection.innerHTML = sectionContent[section]?.content || '<p>Content loading...</p>';
            activeSection.style.display = 'block';
            activeSection.style.opacity = '1';
            activeSection.style.transition = 'opacity 0.3s ease';

            console.log(`✓ Content shown: ${section}`);
        }
    }

    // ============================================================
    // NAVIGATION CLICK HANDLER
    // ============================================================

    function handleNavClick(e) {
        const item = e.currentTarget;
        const section = item.dataset.section;

        console.log(`📱 Nav clicked: ${section}`);

        if (section === 'more') {
            // Open bottom sheet
            openSheet();
        } else {
            // Switch content
            switchSection(section);
            closeSheet();
        }
    }

    // ============================================================
    // SHEET ITEM CLICK HANDLER
    // ============================================================

    function handleSheetItemClick(e) {
        e.preventDefault();
        const item = e.currentTarget;
        const section = item.dataset.section;

        console.log(`📄 Sheet item clicked: ${section}`);

        switchSection(section);
        closeSheet();
    }

    // ============================================================
    // SHEET OPEN/CLOSE FUNCTIONS
    // ============================================================

    function openSheet() {
        console.log('📂 Opening bottom sheet');
        menuSheet.classList.add('active');
        sheetOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeSheet() {
        console.log('✖ Closing bottom sheet');
        menuSheet.classList.remove('active');
        sheetOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // ============================================================
    // ATTACH EVENT LISTENERS
    // ============================================================

    navItems.forEach(item => {
        item.addEventListener('click', handleNavClick);
    });

    sheetItems.forEach(item => {
        item.addEventListener('click', handleSheetItemClick);
    });

    sheetClose?.addEventListener('click', closeSheet);
    sheetOverlay?.addEventListener('click', closeSheet);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSheet();
        }
    });

    // ============================================================
    // INITIALIZE WITH DASHBOARD
    // ============================================================

    switchSection('dashboard');

    console.log('✅ Mobile navigation initialized successfully!');
    console.log('✨ All sections ready!');
}

// ============================================================
// INITIALIZE WHEN DOM IS READY
// ============================================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
} else {
    initMobileNav();
}
