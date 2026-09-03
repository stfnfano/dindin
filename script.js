/**
 * Happy 20th Birthday, Sayang!
 * Interactive Scrapbook Logic, Music Engine, Confetti, Candle Blow & Lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const envelopeScreen = document.getElementById('envelopeScreen');
    const envelopeBox = document.getElementById('envelopeBox');
    const openBtn = document.getElementById('openBtn');
    const mainContent = document.getElementById('mainContent');
    const musicWidget = document.getElementById('musicWidget');
    const musicToggleBtn = document.getElementById('musicToggleBtn');
    const musicDisc = document.getElementById('musicDisc');
    const musicStatus = document.getElementById('musicStatus');
    const bgm = document.getElementById('bgm');
    
    // Cake & Candle
    const blowCandleBtn = document.getElementById('blowCandleBtn');
    const flame1 = document.getElementById('flame1');
    const flame2 = document.getElementById('flame2');
    const candleHint = document.getElementById('candleHint');
    const blowBtnText = document.getElementById('blowBtnText');
    const wishRevealBox = document.getElementById('wishRevealBox');

    // Lightbox Modal
    const photoModal = document.getElementById('photoModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const polaroidCards = document.querySelectorAll('.polaroid-card');

    // Back to top
    const backToTopBtn = document.getElementById('backToTopBtn');

    let isMusicPlaying = false;
    let isCandleExtinguished = false;

    // --- Audio Controller (Smooth MP3 Playback) ---
    bgm.volume = 0.85;

    function playBgm() {
        isMusicPlaying = true;
        musicDisc.classList.add('rotating');
        musicStatus.textContent = 'Memutar musik...';

        const playPromise = bgm.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                isMusicPlaying = true;
                musicDisc.classList.add('rotating');
                musicStatus.textContent = 'Memutar musik...';
            }).catch(err => {
                console.warn('Autoplay waiting for user gesture:', err);
                isMusicPlaying = false;
                musicDisc.classList.remove('rotating');
                musicStatus.textContent = 'Klik untuk putar musik';
            });
        }
    }

    function pauseBgm() {
        isMusicPlaying = false;
        musicDisc.classList.remove('rotating');
        musicStatus.textContent = 'Jeda';
        bgm.pause();
    }

    musicToggleBtn.addEventListener('click', () => {
        if (bgm.paused) {
            playBgm();
        } else {
            pauseBgm();
        }
    });

    // --- Envelope Screen Opening ---
    openBtn.addEventListener('click', () => {
        envelopeBox.classList.add('open');
        playBgm();
        
        // Confetti burst on envelope open
        fireConfetti(window.innerWidth / 2, window.innerHeight / 2, 80);

        setTimeout(() => {
            envelopeScreen.classList.add('opened');
            mainContent.classList.remove('hidden');
            musicWidget.classList.remove('hidden');
            
            // Fire welcome confetti
            fireConfettiBurst();

            setTimeout(() => {
                envelopeScreen.style.display = 'none';
            }, 800);
        }, 800);
    });

    // --- Interactive Cake Candle Blow ---
    blowCandleBtn.addEventListener('click', () => {
        if (isCandleExtinguished) {
            // Relight candle
            flame1.classList.remove('extinguished');
            flame2.classList.remove('extinguished');
            blowBtnText.textContent = 'Make a Wish & Tiup Lilin!';
            candleHint.textContent = 'Klik tombol di atas untuk meniup lilinnya ya sayang ✨';
            isCandleExtinguished = false;
        } else {
            // Blow candle
            flame1.classList.add('extinguished');
            flame2.classList.add('extinguished');
            blowBtnText.textContent = '✨ Lilin Berhasil Ditiup! (Nyalakan Lagi) ✨';
            candleHint.textContent = '🎉 Yeay! Wish kamu sudah terkirim ke langit! 💖';
            wishRevealBox.classList.remove('hidden');
            isCandleExtinguished = true;

            // Grand confetti explosion
            fireCandleCelebration();
        }
    });

    // --- Flip Cards (Tap / Click to Flip for Mobile & Desktop) ---
    const flipCards = document.querySelectorAll('.flip-card');
    flipCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // --- Polaroid Lightbox Modal ---
    polaroidCards.forEach(card => {
        card.addEventListener('click', () => {
            const src = card.getAttribute('data-src');
            const caption = card.getAttribute('data-caption');
            modalImg.src = src;
            modalCaption.textContent = caption;
            photoModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        photoModal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !photoModal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // --- Back to Top ---
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Floating Background Elements Generator ---
    const particleContainer = document.getElementById('particle-container');
    const emojis = ['💖', '✨', '🌸', '🎀', '⭐', '🕊️', '🍰', '💕', '🎂'];

    function spawnParticle() {
        if (document.hidden) return;
        const particle = document.createElement('span');
        particle.className = 'floating-particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.left = Math.random() * 95 + 'vw';
        particle.style.fontSize = (Math.random() * 16 + 14) + 'px';
        particle.style.animationDuration = (Math.random() * 5 + 6) + 's';
        
        particleContainer.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 11000);
    }

    setInterval(spawnParticle, 800);

    // --- Side Scatter Emojis Generator (Bertebaran Murni di Kiri & Kanan) ---
    const sideScatterLeft = document.getElementById('sideScatterLeft');
    const sideScatterRight = document.getElementById('sideScatterRight');
    const cuteSideEmojis = ['🧸', '🌸', '🍓', '🎀', '💖', '✨', '🎂', '🌷', '⭐', '🐰', '🍰', '🍭', '🤍', '💫', '🐱', '🎈', '💐', '🧁', '💎', '🍬', '🕊️'];

    function spawnSideEmoji(container) {
        if (!container || document.hidden) return;
        const span = document.createElement('span');
        span.className = 'scattered-emoji';
        span.textContent = cuteSideEmojis[Math.floor(Math.random() * cuteSideEmojis.length)];
        
        // Random horizontal offset inside stream
        const offset = Math.random() * 65;
        span.style.left = offset + 'px';
        
        // Random size between 22px and 36px
        span.style.fontSize = (Math.random() * 14 + 22) + 'px';
        
        // Random speed
        const duration = Math.random() * 4 + 6;
        span.style.animationDuration = duration + 's';
        
        container.appendChild(span);

        setTimeout(() => {
            if (span.parentNode) {
                span.parentNode.removeChild(span);
            }
        }, (duration + 1) * 1000);
    }

    // Continuously spawn emojis on left and right sides
    setInterval(() => {
        spawnSideEmoji(sideScatterLeft);
    }, 550);

    setInterval(() => {
        spawnSideEmoji(sideScatterRight);
    }, 550);

    // Initial burst so they appear immediately
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            spawnSideEmoji(sideScatterLeft);
            spawnSideEmoji(sideScatterRight);
        }, i * 250);
    }

    // --- Lightweight Built-in Pure Canvas Confetti System ---
    const confettiCanvas = document.createElement('canvas');
    confettiCanvas.style.position = 'fixed';
    confettiCanvas.style.top = '0';
    confettiCanvas.style.left = '0';
    confettiCanvas.style.width = '100vw';
    confettiCanvas.style.height = '100vh';
    confettiCanvas.style.pointerEvents = 'none';
    confettiCanvas.style.zIndex = '9999';
    document.body.appendChild(confettiCanvas);

    const ctx = confettiCanvas.getContext('2d');
    let confettiPieces = [];

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const confettiColors = ['#ff8da1', '#a8d5e5', '#fef08a', '#fbcfe8', '#60a5fa', '#f43f5e', '#38bdf8'];

    function fireConfetti(originX, originY, count = 50) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 12 + 4;
            confettiPieces.push({
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 4,
                size: Math.random() * 8 + 6,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 12,
                opacity: 1,
                decay: Math.random() * 0.015 + 0.008
            });
        }
    }

    function fireConfettiBurst() {
        fireConfetti(window.innerWidth * 0.25, window.innerHeight * 0.3, 60);
        fireConfetti(window.innerWidth * 0.75, window.innerHeight * 0.3, 60);
        setTimeout(() => {
            fireConfetti(window.innerWidth * 0.5, window.innerHeight * 0.25, 80);
        }, 300);
    }

    function fireCandleCelebration() {
        const rect = blowCandleBtn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        fireConfetti(centerX, centerY, 100);
        setTimeout(() => fireConfetti(window.innerWidth * 0.2, centerY, 50), 200);
        setTimeout(() => fireConfetti(window.innerWidth * 0.8, centerY, 50), 400);
    }

    function updateConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        for (let i = confettiPieces.length - 1; i >= 0; i--) {
            const p = confettiPieces[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.3; // gravity
            p.vx *= 0.98;
            p.rotation += p.rotationSpeed;
            p.opacity -= p.decay;

            if (p.opacity <= 0 || p.y > window.innerHeight + 20) {
                confettiPieces.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            ctx.restore();
        }

        requestAnimationFrame(updateConfetti);
    }
    requestAnimationFrame(updateConfetti);
});
