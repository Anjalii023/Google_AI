document.addEventListener("DOMContentLoaded", () => {
    // Setup navigation clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const moduleName = link.getAttribute('data-nav');
            if (moduleName) {
                navigate(moduleName);
            }
        });
    });

    // Check initial state
    const isOnboarded = localStorage.getItem('onboarded') === 'true';
    if (!isOnboarded) {
        navigate('ONBOARDING');
    } else {
        navigate('DASHBOARD');
    }
});

function navigate(moduleName) {
    // Update global state tracking
    window.currentModule = moduleName;

    // Helper function to show/hide specific fixed UI elements
    const setVisibility = (id, show) => {
        const el = document.getElementById(id);
        if (el) {
            if (show) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        }
    };

    // If onboarding, hide the global navigation and header
    if (moduleName === 'ONBOARDING') {
        setVisibility('global-sidebar', false);
        setVisibility('global-header', false);
        setVisibility('global-mobile-nav', false);
    } else {
        setVisibility('global-sidebar', true);
        setVisibility('global-header', true);
        setVisibility('global-mobile-nav', true);
        
        // Update header greeting if dashboard
        if (moduleName === 'DASHBOARD') {
            const hr = new Date().getHours();
            let greeting = 'Good morning';
            if (hr >= 12 && hr < 18) greeting = 'Good afternoon';
            else if (hr >= 18) greeting = 'Good evening';
            const greetingEl = document.getElementById('header-greeting');
            if (greetingEl) greetingEl.textContent = `${greeting}, User`;
            
            // Also update sidebar active state
            updateSidebarActive('DASHBOARD');
        } else {
            updateSidebarActive(moduleName);
        }
    }

    // Hide all module containers
    document.querySelectorAll('.module-container').forEach(container => {
        container.classList.add('hidden');
    });

    // Show the target module container
    const target = document.getElementById(`module-${moduleName}`);
    if (target) {
        target.classList.remove('hidden');
    }

    // Optional: add hash to URL
    window.location.hash = moduleName;
}

function updateSidebarActive(moduleName) {
    document.querySelectorAll('.nav-link').forEach(link => {
        // Simple reset
        link.className = link.className.replace('bg-violet-100/60 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 rounded-full', 'text-zinc-500 dark:text-zinc-400');
        
        if (link.dataset.nav === moduleName) {
            link.className = link.className.replace('text-zinc-500 dark:text-zinc-400', 'bg-violet-100/60 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 rounded-full');
        }
    });

    // Mobile nav active
    document.querySelectorAll('#global-mobile-nav button').forEach(btn => {
        // this is rudimentary for now
    });
}

function finishOnboarding(userGoal) {
    localStorage.setItem('onboarded', 'true');
    if (userGoal) {
        localStorage.setItem('userGoal', userGoal);
    }
    navigate('DASHBOARD');
}
