        const views = Object.keys(window.VIEW_THEMES);
        const viewThemes = window.VIEW_THEMES;

        function switchView(viewName) {
            activeViewName = viewName;
            views.forEach(v => {
                const el = document.getElementById(`view-${v}`);
                if (el) {
                    if (v === viewName) {
                        el.classList.remove('hidden');
                    } else {
                        el.classList.add('hidden');
                    }
                }

                // Update active state on sidebar blocks
                const navBtn = document.getElementById(`nav-${v}`);
                if (navBtn) {
                    if (v === viewName) {
                        navBtn.classList.add('active');
                    } else {
                        navBtn.classList.remove('active');
                    }
                }
            });

            // Update status text and theme
            const statusEl = document.getElementById('status-text');
            if (statusEl) {
                if (viewName === 'home') {
                    statusEl.innerText = 'Home';
                } else {
                    statusEl.innerText = viewName.toUpperCase();
                }
            }

            if (viewThemes[viewName]) {
                currentThemeColor = viewThemes[viewName];
            }
        }

        // Helper to convert HSL to RGB for smooth screen-wide gradient transitions
        function hslToRgb(h, s, l) {
            let r, g, b;
            if (s === 0) {
                r = g = b = l;
            } else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1/6) return p + (q - p) * 6 * t;
                    if (t < 1/2) return q;
                    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                    return p;
                };
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                r = hue2rgb(p, q, h + 1/3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1/3);
            }
            return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
        }

        // Toggle Exclusive Mobile Navigation Dropdown
