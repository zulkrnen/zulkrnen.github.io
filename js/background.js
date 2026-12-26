        const canvas = document.getElementById('ambient-canvas');
        const ctx = canvas.getContext('2d');

        let width, height;
        let mouse = { 
            x: window.innerWidth / 2, 
            y: window.innerHeight / 2, 
            targetX: window.innerWidth / 2, 
            targetY: window.innerHeight / 2
        };
        
        let activeViewName = 'home';
        let homeColorHue = 0; // Dynamic hue shifter for Home landing view

        // Initial orb position off-center (e.g., top-right corner)
        let mouseX = window.innerWidth * 0.85;
        let mouseY = window.innerHeight * 0.15;

        const heroTitle = document.getElementById('hero-title');

        
        // Auto-index all drawer children for staggered cascade animations with proper direction handling
        document.querySelectorAll('#mobile-nav-menu').forEach(menu => {
            const items = menu.children;
            Array.from(items).forEach((item, index) => {
                // Nav menu opens downward: normal order (0, 1, 2...)
                item.style.setProperty('--i', index);
                item.style.setProperty('--total', items.length);
            });
        });

        document.querySelectorAll('#mobile-social-menu, #mobile-credit-menu').forEach(menu => {
            const items = menu.children;
            Array.from(items).forEach((item, index) => {
                // Bottom-anchored menus open upward: reverse order so the top item goes first
                const invertedIndex = items.length - 1 - index;
                item.style.setProperty('--i', invertedIndex);
                item.style.setProperty('--total', items.length);
            });
        });

        // Auto-collapse mobile drawers when tapping outside
        document.addEventListener('click', (e) => {
            // Collect all drawer elements and toggle buttons
            const drawers = document.querySelectorAll(
                '#mobile-nav-menu, #mobile-social-menu, #mobile-credit-menu'
            );
            const toggles = document.querySelectorAll(
                '#mobile-nav-toggle, #mobile-social-toggle, #mobile-credit-toggle'
            );
            
            // Check if the click was inside any drawer or any toggle button
            const isClickInsideDrawer = Array.from(drawers).some(drawer => drawer.contains(e.target));
            const isClickOnToggle = Array.from(toggles).some(toggle => toggle.contains(e.target));

            // If tapped outside both the drawer content and the toggle buttons, close all drawers
            if (!isClickInsideDrawer && !isClickOnToggle) {
                drawers.forEach(drawer => {
                    if (drawer.classList.contains('collapsible-open')) {
                        drawer.classList.remove('collapsible-open');
                        drawer.classList.add('collapsible-closed');
                    }
                });
            }
        });
        
        let currentThemeColor = { r: 56, g: 85, b: 128 }; // Default blue-slate glow

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        
        window.addEventListener('resize', resize);
        resize();


        // Touch support
        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                mouse.targetX = e.touches[0].clientX;
                mouse.targetY = e.touches[0].clientY;
            }
        });


        // Mouse movement tracking
        window.addEventListener('mousemove', (e) => {
            // Update canvas target coords so the orb follows the cursor smoothly
            mouse.targetX = e.clientX;
            mouse.targetY = e.clientY;

            // Update the CSS variables directly for the text gradient
            const heroTitle = document.getElementById('hero-title');
            if (heroTitle) {
                const rect = heroTitle.getBoundingClientRect();
                heroTitle.style.setProperty('--x', `${e.clientX - rect.left}px`);
                heroTitle.style.setProperty('--y', `${e.clientY - rect.top}px`);
            }
        });
        /*
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            
            if (!mouse.hasMoved) {
                const heroTitle = document.getElementById('hero-title');
                if (heroTitle) {
                    const rect = heroTitle.getBoundingClientRect();
                    // Position precisely at the top-right corner inside the title box
                    mouse.targetX = rect.left + rect.width - 40;
                    mouse.targetY = rect.top + 30;
                    mouse.x = rect.left + rect.width - 40;
                    mouse.y = rect.top + 30;

                    // Set initial text light position relative to the title
                    heroTitle.style.setProperty('--x', `${rect.width - 40}px`);
                    heroTitle.style.setProperty('--y', `30px`);
                }
            }
        }
        */

        window.addEventListener('resize', resize);
        resize();

        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                mouse.hasMoved = true; // Added
                mouse.targetX = e.touches[0].clientX;
                mouse.targetY = e.touches[0].clientY;
            }
        });

        // Interactive Light Highlight on Hero Name
        window.addEventListener('mousemove', (e) => {
            mouse.hasMoved = true;
            // Update canvas target coords so the orb follows the cursor smoothly
            mouse.targetX = e.clientX;
            mouse.targetY = e.clientY;

            // Calculate mouse position relative to hero title bounding box for the light gradient
            const heroTitle = document.getElementById('hero-title');
            if (heroTitle) {
                const rect = heroTitle.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                heroTitle.style.setProperty('--x', `${x}px`);
                heroTitle.style.setProperty('--y', `${y}px`);
            }
        });

        
        // View Switcher logic
