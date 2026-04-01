
// ============================================================
// VEDHAI PREMIUM SIDEBAR - JAVASCRIPT
// Mobile Toggle, Animations, Responsive Behavior
// ============================================================

console.log('🚀 Loading Premium Sidebar System...');

// ============================================================
// DOM ELEMENTS
// ============================================================

const sidebar = document.querySelector('.app-sidebar');
const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const navItems = document.querySelectorAll('.nav-item');
const appMain = document.querySelector('.app-main');
const appHeader = document.querySelector('.app-header');

// ============================================================
// MOBILE SIDEBAR TOGGLE
// ============================================================

function initMobileSidebarToggle() {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.classList.add('sidebar-overlay');
    overlay.addEventListener('click', closeSidebar);
    document.body.appendChild(overlay);

    // Toggle sidebar on button click
    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', toggleSidebar);
    }

    // Close sidebar when nav item is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });

    console.log('✓ Mobile sidebar toggle initialized');
}

function toggleSidebar() {
    const sidebar = document.querySelector('.app-sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    if (sidebar.classList.contains('mobile-active')) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function openSidebar() {
    const sidebar = document.querySelector('.app-sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    sidebar.classList.add('mobile-active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Add animation effect
    sidebar.style.animation = 'slideInLeft 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards';

    console.log('📂 Sidebar opened');
}

function closeSidebar() {
    const sidebar = document.querySelector('.app-sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    sidebar.classList.remove('mobile-active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';

    // Add animation effect
    sidebar.style.animation = 'slideOutLeft 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards';

    console.log('✖ Sidebar closed');
}

// ============================================================
// NAVIGATION ITEM CLICK HANDLER
// ============================================================

function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const section = item.dataset.section;
            if (!section) return;

            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');

            // Show content section
            const contentSection = document.getElementById(section + '-section');
            if (contentSection) {
                // Hide all sections
                document.querySelectorAll('.content-section').forEach(sec => {
                    sec.classList.remove('active');
                });

                // Show selected section
                contentSection.classList.add('active');

                console.log(`🔄 Navigated to: ${section}`);
            }

            // Close mobile sidebar
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });

    console.log('✓ Navigation setup complete');
}

// ============================================================
// RESPONSIVE BEHAVIOR
// ============================================================

function handleWindowResize() {
    const width = window.innerWidth;
    const sidebar = document.querySelector('.app-sidebar');

    if (width > 768) {
        // Desktop mode - always show sidebar
        sidebar.classList.remove('mobile-active');
        document.body.style.overflow = 'auto';
        sidebar.style.animation = 'none';
    }

    console.log(`📐 Window resized: ${width}px`);
}

window.addEventListener('resize', handleWindowResize);

// ============================================================
// ACTIVE ITEM ANIMATION ON PAGE LOAD
// ============================================================

function setActiveNavItem(section) {
    navItems.forEach(item => {
        if (item.dataset.section === section) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Set dashboard as default on load
window.addEventListener('load', () => {
    setActiveNavItem('dashboard');
    console.log('✓ Default navigation set to Dashboard');
});

// ============================================================
// SIDEBAR LOGO ANIMATION
// ============================================================

function setupLogoAnimation() {
    const logo = document.querySelector('.sidebar-logo img');
    if (logo) {
        logo.addEventListener('click', () => {
            setActiveNavItem('dashboard');
            const dashboardSection = document.getElementById('dashboard-section');
            if (dashboardSection) {
                dashboardSection.scrollIntoView({ behavior: 'smooth' });
            }
        });

        console.log('✓ Logo click handler attached');
    }
}

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Toggle sidebar with Escape key
        if (e.key === 'Escape' && window.innerWidth <= 768) {
            closeSidebar();
        }

        // Navigate with arrow keys (optional)
        const currentIndex = Array.from(navItems).findIndex(item => 
            item.classList.contains('active')
        );

        if (e.key === 'ArrowDown' && currentIndex < navItems.length - 1) {
            navItems[currentIndex + 1].click();
        } else if (e.key === 'ArrowUp' && currentIndex > 0) {
            navItems[currentIndex - 1].click();
        }
    });

    console.log('✓ Keyboard shortcuts enabled');
}

// ============================================================
// SMOOTH TRANSITIONS
// ============================================================

function setupSmoothTransitions() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Smooth fade-in for content sections
    const style = document.createElement('style');
    style.textContent = `
        .content-section.active {
            animation: fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    console.log('✓ Smooth transitions initialized');
}

// ============================================================
// INITIALIZATION
// ============================================================

function initPremiumSidebar() {
    console.log('='.repeat(50));
    console.log('VEDHAI PREMIUM SIDEBAR INITIALIZING');
    console.log('='.repeat(50));

    initMobileSidebarToggle();
    setupNavigation();
    setupLogoAnimation();
    setupKeyboardShortcuts();
    setupSmoothTransitions();

    console.log('✓ All systems ready');
    console.log('🎉 Premium Sidebar System Active!');
    console.log('='.repeat(50));
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPremiumSidebar);
} else {
    initPremiumSidebar();
}

// ============================================================
// DEBUG MODE (Optional)
// ============================================================

window.sidebarDebug = {
    toggleSidebar,
    openSidebar,
    closeSidebar,
    setActiveNavItem,
    getSidebarStatus: () => {
        const sidebar = document.querySelector('.app-sidebar');
        return {
            isActive: sidebar?.classList.contains('mobile-active'),
            windowWidth: window.innerWidth,
            isMobile: window.innerWidth <= 768
        };
    },
    getAllNavItems: () => {
        return Array.from(navItems).map(item => ({
            section: item.dataset.section,
            isActive: item.classList.contains('active'),
            text: item.textContent.trim()
        }));
    }
};

console.log('💡 Debug commands available at: window.sidebarDebug');
