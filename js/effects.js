        const orbs = [
            { x: width * 0.3, y: height * 0.4, vx: 0.3, vy: 0.2, radius: 450, color: 'rgba(20, 28, 45, 0.9)' },
            { x: width * 0.7, y: height * 0.6, vx: -0.2, vy: 0.3, radius: 500, color: 'rgba(12, 35, 40, 0.7)' },
            { x: width * 0.5, y: height * 0.5, vx: 0.1, vy: -0.2, radius: 400, color: 'rgba(25, 20, 35, 0.8)' }
        ];

        function animate() {
            mouse.x += (mouse.targetX - mouse.x) * 0.03;
            mouse.y += (mouse.targetY - mouse.y) * 0.03;

            ctx.fillStyle = '#050608';
            ctx.fillRect(0, 0, width, height);

            orbs.forEach((orb) => {
                orb.x += orb.vx;
                orb.y += orb.vy;

                if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
                if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

                const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
                grad.addColorStop(0, orb.color);
                grad.addColorStop(1, 'rgba(5, 6, 8, 0)');

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            // Dynamic color calculation
            let activeRGB = currentThemeColor;
            if (activeViewName === 'home') {
                homeColorHue = (homeColorHue + 0.15) % 360;
                const posXRatio = Math.min(Math.max(mouse.x / width, 0), 1);
                const blendedHue = (homeColorHue + posXRatio * 120) % 360;
                activeRGB = hslToRgb(blendedHue / 360, 0.7, 0.55);
            }

            // Dynamic cursor radial spotlight
            const mouseGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 450);
            mouseGrad.addColorStop(0, `rgba(${activeRGB.r}, ${activeRGB.g}, ${activeRGB.b}, 0.65)`);
            mouseGrad.addColorStop(0.5, `rgba(${activeRGB.r}, ${activeRGB.g}, ${activeRGB.b}, 0.25)`);
            mouseGrad.addColorStop(1, 'rgba(5, 6, 8, 0)');

            ctx.fillStyle = mouseGrad;
            ctx.beginPath();
            ctx.arc(mouse.x, mouse.y, 450, 0, Math.PI * 2);
            ctx.fill();

            requestAnimationFrame(animate);
        }

        animate();


        

        
        // Mobile Typewriter Effect
        
        const words = ["Designer", "Thinker", "Engineer"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingSpeed = 120;
        const deletingSpeed = 80;
        const pauseTime = 2000;

        function typeWriter() {
            const currentWord = words[wordIndex];
            const targetElement = document.getElementById('typewriter-text');
    
            if (!targetElement) return;

            if (isDeleting) {
                targetElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                targetElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? deletingSpeed : typingSpeed;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = pauseTime;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            setTimeout(typeWriter, typeSpeed);
        }

        // Start the typewriter loop when page loads
        typeWriter();























        /* MODAL, CAROUSEL & OUTRO LOGIC  */

