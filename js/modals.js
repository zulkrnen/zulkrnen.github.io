        const sectionThemes = [
            { r: 34, g: 211, b: 238, hex: '#22d3ee' },   // Cyan (About Me)
            { r: 44, g: 255, b: 5, hex: '#2cff05' },   // Neon Green (My Approach)
            { r: 168, g: 85, b: 247, hex: '#a855f7' },   // Purple (Bridging Tech & Strategy)
            { r: 244, g: 63, b: 94,  hex: '#f43f5e' },   // Rose (Current Focus)
            { r: 251, g: 191, b: 36, hex: '#fbbf24' }    // Amber (Outro)
        ];

        let currentSlideIndex = 0;
        const totalSlides = 6;

        // Touch Swipe Gestures for Mobile Modal Carousel
        let touchStartX = 0;
        let touchEndX = 0;

        const modalContainer = document.getElementById('statement-modal');
        if (modalContainer) {
            modalContainer.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, {passive: true});

            modalContainer.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipeGesture();
            }, {passive: true});
        }

        function handleSwipeGesture() {
            if (touchEndX < touchStartX - 50) {
                navigateSlide(1);
            }
            if (touchEndX > touchStartX + 50) {
                navigateSlide(-1);
            }
        }

        
        function navigateSlide(direction) {
            let nextIndex = currentSlideIndex + direction;    
            // If the user is on the 5th slide (index 4) and tries to go forward    
            if (currentSlideIndex === 4 && direction > 0) {        
                goToSlide(5); // Advance to the 6th Bye slide
                return;
            }
    
            // Standard looping boundary checks for normal navigation    
            if (nextIndex >= totalSlides) nextIndex = 0;    
            if (nextIndex < 0) nextIndex = totalSlides - 1;    
            goToSlide(nextIndex);
        }


function goToSlide(index) {
    const slides = document.querySelectorAll('.statement-slide');
    const beadContainer = document.getElementById('pagination-beads');
    if (!beadContainer) return;
    const beads = beadContainer.children;

    slides.forEach((slide, i) => {
        slide.classList.remove('opacity-100', 'translate-x-0', 'opacity-0', 'translate-x-full', '-translate-x-full');
        if (i === index) {
            slide.classList.add('opacity-100', 'translate-x-0');
            slide.style.pointerEvents = 'auto';
        } else if (i < index) {
            slide.classList.add('opacity-0', '-translate-x-full');
            slide.style.pointerEvents = 'none';
        } else {
            slide.classList.add('opacity-0', 'translate-x-full');
            slide.style.pointerEvents = 'none';
        }
    });

    // Handle Bead States
    if (index === 5) {
        // SPECIAL CASE: 6th Slide (Bye Slide) - Collapse all 5 beads into a single center point
        Array.from(beads).forEach((bead, i) => {
            bead.className = "w-2 h-2 rounded-full bg-white/40 transition-all duration-500 transform scale-50 opacity-50";
            bead.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
            bead.style.boxShadow = "none";
        });

        // 1.5 second delay before auto-closing the modal completely
        setTimeout(() => {
            closeModalWithOutro();
            // Clean up history state if back button tracking is used
            if (history.state && history.state.modalOpen) {
                history.back();
            }
        }, 1800);

    } else {
        // Normal behavior for slides 0 to 4
        Array.from(beads).forEach((bead, i) => {
            if (i === index) {
                const theme = sectionThemes[i];
                bead.className = "w-4 h-4 rounded-full transition-all duration-300 transform scale-125 cursor-pointer";
                bead.style.backgroundColor = theme.hex;
                bead.style.boxShadow = `0 0 15px rgba(${theme.r}, ${theme.g}, ${theme.b}, 0.9)`;
            } else {
                bead.className = "w-2.5 h-2.5 rounded-full bg-white/30 hover:bg-white/60 transition-all duration-300 cursor-pointer";
                bead.style.backgroundColor = "";
                bead.style.boxShadow = "";
            }
        });
    }

    currentSlideIndex = index;
    // Update theme color if within standard index range (0-4), keep last theme for slide 5
    if (index < sectionThemes.length) {
        currentThemeColor = sectionThemes[index];
    }
}
       
        // Modal Open/Close & Outro Exit Sequence
function toggleStatementModal() {
    const modal = document.getElementById('statement-modal');
    const card = document.getElementById('statement-card');
    if (!modal || !card) return;

    const isOpen = modal.classList.contains('opacity-100');

    if (!isOpen) {
        goToSlide(0);
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100', 'pointer-events-auto');
        card.classList.remove('scale-90', 'opacity-0');
        card.classList.add('scale-100', 'opacity-100');
        history.pushState({ modalOpen: true }, '');
    } else {
        closeModalWithOutro(); // <--- Instantly closes when toggled open
    }
}

        function closeModalWithOutro() {
            const modal = document.getElementById('statement-modal');
            const card = document.getElementById('statement-card');
            if (!modal || !card) return;

            // Instantly disable pointer events so clicks pass through immediately
            modal.classList.remove('pointer-events-auto');
            modal.classList.add('pointer-events-none');

            modal.classList.remove('opacity-100');
            modal.classList.add('opacity-0');
            card.classList.remove('scale-100');
            card.classList.add('scale-90', 'opacity-0');

            setTimeout(() => {
                card.classList.remove('scale-90');
                card.classList.add('scale-95', 'opacity-100');
            }, 700);
        }

        // Keyboard & Back Button Handlers
window.addEventListener('keydown', (e) => {
    const modal = document.getElementById('statement-modal');
    if (!modal || !modal.classList.contains('opacity-100')) return;

    if (e.key === 'Escape') {
        closeModalWithOutro(); // <--- Instantly closes on ESC
        if (history.state && history.state.modalOpen) {
            history.back();
        }
    } else if (e.key === 'ArrowRight') {
        navigateSlide(1);
    } else if (e.key === 'ArrowLeft') {
        navigateSlide(-1);
    }
});

window.addEventListener('popstate', (e) => {
    const modal = document.getElementById('statement-modal');
    if (modal && modal.classList.contains('opacity-100')) {
        closeModalWithOutro(); // <--- Instantly closes on browser back
    }
});





        function toggleColophonModal() {
    const modal = document.getElementById('colophon-modal');
    const card = document.getElementById('colophon-card');
    if (!modal || !card) return;

    const isOpen = modal.classList.contains('opacity-100');

    if (!isOpen) {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100', 'pointer-events-auto');
        card.classList.remove('scale-95', 'opacity-0');
        card.classList.add('scale-100', 'opacity-100');
    } else {
        modal.classList.remove('opacity-100', 'pointer-events-auto');
        modal.classList.add('opacity-0', 'pointer-events-none');
        card.classList.remove('scale-100', 'opacity-100');
        card.classList.add('scale-95', 'opacity-0');
    }
}

// Update your global ESC key listener to also check for the colophon modal
window.addEventListener('keydown', (e) => {
    const colophonModal = document.getElementById('colophon-modal');
    if (colophonModal && colophonModal.classList.contains('opacity-100') && e.key === 'Escape') {
        toggleColophonModal();
    }
});
        

        
