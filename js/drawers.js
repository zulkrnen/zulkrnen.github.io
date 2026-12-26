        function toggleMobileNav() {
            const navMenu = document.getElementById('mobile-nav-menu');
            const socialMenu = document.getElementById('mobile-social-menu');
            const creditMenu = document.getElementById('mobile-credit-menu');
            
            if (socialMenu && !socialMenu.classList.contains('collapsible-closed')) {
                socialMenu.classList.add('collapsible-closed');
                socialMenu.classList.remove('collapsible-open');
            }
            if (creditMenu && !creditMenu.classList.contains('collapsible-closed')) {
                creditMenu.classList.add('collapsible-closed');
                creditMenu.classList.remove('collapsible-open');
            }
            
            const isOpen = navMenu.classList.contains('collapsible-open');
            if (isOpen) {
                navMenu.classList.remove('collapsible-open');
                navMenu.classList.add('collapsible-closed');
            } else {
                navMenu.classList.remove('collapsible-closed');
                navMenu.classList.add('collapsible-open');
            }
        }

        // Toggle Exclusive Mobile Social Dropdown
        function toggleMobileSocial() {
            const navMenu = document.getElementById('mobile-nav-menu');
            const socialMenu = document.getElementById('mobile-social-menu');
            const creditMenu = document.getElementById('mobile-credit-menu');
            
            if (navMenu && !navMenu.classList.contains('collapsible-closed')) {
                navMenu.classList.add('collapsible-closed');
                navMenu.classList.remove('collapsible-open');
            }
            if (creditMenu && !creditMenu.classList.contains('collapsible-closed')) {
                creditMenu.classList.add('collapsible-closed');
                creditMenu.classList.remove('collapsible-open');
            }
            
            const isOpen = socialMenu.classList.contains('collapsible-open');
            if (isOpen) {
                socialMenu.classList.remove('collapsible-open');
                socialMenu.classList.add('collapsible-closed');
            } else {
                socialMenu.classList.remove('collapsible-closed');
                socialMenu.classList.add('collapsible-open');
            }
        }

        // Toggle Mobile Credit Drawer
        function toggleMobileCredit() {
            const navMenu = document.getElementById('mobile-nav-menu');
            const socialMenu = document.getElementById('mobile-social-menu');
            const creditMenu = document.getElementById('mobile-credit-menu');

            if (navMenu && !navMenu.classList.contains('collapsible-closed')) {
                navMenu.classList.add('collapsible-closed');
                navMenu.classList.remove('collapsible-open');
            }
            if (socialMenu && !socialMenu.classList.contains('collapsible-closed')) {
                socialMenu.classList.add('collapsible-closed');
                socialMenu.classList.remove('collapsible-open');
            }

            const isOpen = creditMenu.classList.contains('collapsible-open');
            if (isOpen) {
                creditMenu.classList.remove('collapsible-open');
                creditMenu.classList.add('collapsible-closed');
            } else {
                creditMenu.classList.remove('collapsible-closed');
                creditMenu.classList.add('collapsible-open');
            }
        }

        // Deep ambient color Orbs
