/* ==========================================================================
   INTERACTIVE LOGIC - ROMANTIC BIRTHDAY WEB
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. DATE CALCULATION (TOMORROW TARGET)
    // ----------------------------------------------------
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 1);
    targetDate.setHours(0, 0, 0, 0); // Midnight tomorrow
    // Format target date for display (Indonesian language format)
    const monthsId = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const targetDateStr = `${targetDate.getDate()} ${monthsId[targetDate.getMonth()]} ${targetDate.getFullYear()}`;
    document.getElementById('targetDateStr').textContent = targetDateStr;
    document.getElementById('currentDateStr').textContent = targetDateStr;
    // ----------------------------------------------------
    // 2. BACKGROUND PARTICLES SYSTEM (HEARTS & STARS)
    // ----------------------------------------------------
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    const particles = [];
    const maxParticles = 40;
    class HeartParticle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 50;
            this.size = Math.random() * 8 + 6;
            this.speedY = Math.random() * 0.8 + 0.4;
            this.speedX = Math.sin(Math.random() * 2) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.fadeSpeed = Math.random() * 0.002 + 0.001;
            // Palette of romantic colors (pinks, rose, white)
            const colors = ['#ff4d79', '#ff94b8', '#ffccd5', '#ffffff', '#e0b0ff'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.type = Math.random() > 0.4 ? 'heart' : 'circle';
        }
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            this.opacity -= this.fadeSpeed;
            if (this.opacity <= 0 || this.y < -20 || this.x < -20 || this.x > width + 20) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            if (this.type === 'heart') {
                ctx.beginPath();
                const d = this.size;
                const x = this.x;
                const y = this.y;
                
                // Draw heart shape using cubic bezier curves
                ctx.moveTo(x, y + d / 4);
                ctx.quadraticCurveTo(x, y, x + d / 2, y);
                ctx.quadraticCurveTo(x + d, y, x + d, y + d / 3);
                ctx.quadraticCurveTo(x + d, y + (d * 2) / 3, x + d / 2, y + d);
                ctx.quadraticCurveTo(x, y + (d * 2) / 3, x, y + d / 3);
                ctx.quadraticCurveTo(x, y, x + d / 2, y);
                ctx.closePath();
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size / 3, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }
    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new HeartParticle());
    }
    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
    // ----------------------------------------------------
    // 3. BACKGROUND MUSIC LOGIC
    // ----------------------------------------------------
    const bgMusic = document.getElementById('bgMusic');
    const musicWidget = document.getElementById('musicWidget');
    const musicToggleBtn = document.getElementById('musicToggleBtn');
    const discIcon = musicWidget.querySelector('.music-icon i');
    function playMusic() {
        bgMusic.play().then(() => {
            musicWidget.classList.add('show');
            discIcon.classList.add('fa-spin');
            musicToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }).catch(err => {
            console.log("Audio autoplay prevented. Awaiting interaction.", err);
        });
    }
    function toggleMusic() {
        if (bgMusic.paused) {
            bgMusic.play();
            discIcon.classList.add('fa-spin');
            musicToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            bgMusic.pause();
            discIcon.classList.remove('fa-spin');
            musicToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    }
    musicToggleBtn.addEventListener('click', toggleMusic);
    // ----------------------------------------------------
    // 4. TRANSITIONS & PAGES LOGIC
    // ----------------------------------------------------
    const coverPage = document.getElementById('coverPage');
    const quizPage = document.getElementById('quizPage');
    const letterPage = document.getElementById('letterPage');
    const startBtn = document.getElementById('startBtn');
    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
    function goToQuiz() {
        // Play music immediately on first interactive click
        playMusic();
        
        coverPage.classList.remove('active');
        setTimeout(() => {
            coverPage.style.display = 'none';
            quizPage.style.display = 'block';
            setTimeout(() => {
                quizPage.classList.add('active');
            }, 50);
        }, 500);
    }
    startBtn.addEventListener('click', goToQuiz);
    openEnvelopeBtn.addEventListener('click', goToQuiz);
    // ----------------------------------------------------
    // 5. DODGING "NO" BUTTON LOGIC (ELEGANT DYNAMIC PHYSIC)
    // ----------------------------------------------------
    const btnNo = document.getElementById('btnNo');
    const btnYes = document.getElementById('btnYes');
    const quizCard = quizPage.querySelector('.glass-card');
    function dodgeButton() {
        const cardRect = quizCard.getBoundingClientRect();
        const btnRect = btnNo.getBoundingClientRect();
        // Calculate maximum bounds relative to the card container
        const maxX = cardRect.width - btnRect.width - 30;
        const maxY = cardRect.height - btnRect.height - 30;
        // Ensure new positions are within card boundaries
        let randomX = Math.random() * maxX + 15;
        let randomY = Math.random() * maxY + 15;
        // Apply absolute positioning
        btnNo.style.position = 'absolute';
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
    }
    // Trigger dodge on both desktop hover and mobile tap
    btnNo.addEventListener('mouseenter', dodgeButton);
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Stop click event
        dodgeButton();
    });
    // ----------------------------------------------------
    // 6. QUIZ COMPLETED & COUNTDOWN REVEAL
    // ----------------------------------------------------
    const countdownBox = document.getElementById('countdownBox');
    btnYes.addEventListener('click', () => {
        // Confetti explosion
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });
        // Hide the quiz question box
        const quizBox = quizPage.querySelector('.quiz-box');
        quizBox.style.opacity = '0';
        quizBox.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            quizBox.style.display = 'none';
            // Show countdown
            countdownBox.classList.add('active');
            startCountdown();
        }, 400);
    });
    // ----------------------------------------------------
    // 7. COUNTDOWN TIMER SYSTEM
    // ----------------------------------------------------
    let countdownInterval;
    function startCountdown() {
        function updateTimer() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            if (distance <= 0) {
                clearInterval(countdownInterval);
                // Reveal letter page automatically if countdown expires
                revealLetter();
                return;
            }
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
            document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
            document.getElementById('cdMinutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('cdSeconds').textContent = String(seconds).padStart(2, '0');
        }
        updateTimer();
        countdownInterval = setInterval(updateTimer, 1000);
    }
    // Bypass countdown button
    document.getElementById('btnBypass').addEventListener('click', () => {
        revealLetter();
    });
    // ----------------------------------------------------
    // 8. REVEAL LETTER & TRIGGER CELEBRATION
    // ----------------------------------------------------
    function revealLetter() {
        clearInterval(countdownInterval);
        // Transition animation to Letter Page
        quizPage.classList.remove('active');
        setTimeout(() => {
            quizPage.style.display = 'none';
            letterPage.style.display = 'block';
            setTimeout(() => {
                letterPage.classList.add('active');
                
                // Blast birthday confetti multiple times
                triggerContinuousConfetti();
                
                // Start typing the romantic letter
                startTypewriter();
            }, 50);
        }, 500);
    }
    function triggerContinuousConfetti() {
        const duration = 3 * 1000;
        const end = Date.now() + duration;
        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });
            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
    // ----------------------------------------------------
    // 9. TYPEWRITER EFFECT FOR THE WISHES LETTER
    // ----------------------------------------------------
    const romanticText = [
        "Hai Sayang... 💖",
        "Selamat ulang tahun ya! Hari ini adalah hari terfavoritku di sepanjang tahun, karena di tanggal inilah semesta melahirkan sosok paling istimewa, manis, dan luar biasa penyayang: **KAMU**.",
        "Aku hanya ingin mengucapkan terima kasih. Terima kasih sudah bersedia lahir ke dunia, mendampingi hari-hariku dengan kesabaranmu, dan menjadi alasan di balik senyumku setiap hari. Kamu adalah tempatku pulang sekaligus petualangan terbaikku.",
        "Di usiamu yang baru ini, aku berdoa agar kamu selalu dikelilingi kebahagiaan yang melimpah, kesehatan, dan kemudahan dalam setiap langkah mengejar impianmu. Aku ingin kamu tahu bahwa aku akan selalu ada di sini, di sampingmu, menggenggam tanganmu baik saat senang maupun saat badai datang.",
        "Semoga kita bisa terus merayakan hari bahagia ini bersama-sama, saling mendukung, dan tumbuh dewasa bersama hingga waktu yang sangat lama.",
        "Sekali lagi, selamat bertambah umur kesayanganku. Aku sayang kamu, hari ini, esok, dan selamanya. 🌹💖"
    ];
    let typingSpeed = 45; // Milliseconds per character
    let textIndex = 0;
    let charIndex = 0;
    const typedTextContainer = document.getElementById('typedText');
    function startTypewriter() {
        typedTextContainer.innerHTML = ''; // Clear container
        textIndex = 0;
        charIndex = 0;
        typeNextParagraph();
    }
    function typeNextParagraph() {
        if (textIndex < romanticText.length) {
            const paragraph = document.createElement('p');
            paragraph.style.marginBottom = '1.5rem';
            typedTextContainer.appendChild(paragraph);
            
            typeCharacter(romanticText[textIndex], paragraph, () => {
                textIndex++;
                charIndex = 0;
                // Wait briefly before typing next paragraph for natural rhythm
                setTimeout(typeNextParagraph, 700);
            });
        } else {
            // Typing fully completed, add blinking heart at the end
            const heart = document.createElement('span');
            heart.className = 'typed-cursor';
            typedTextContainer.appendChild(heart);
        }
    }
    function typeCharacter(text, paragraphElement, onComplete) {
        if (charIndex < text.length) {
            let char = text.charAt(charIndex);
            
            // Markdown rendering support for bold markers (**)
            if (text.substring(charIndex, charIndex + 2) === '**') {
                const closingIndex = text.indexOf('**', charIndex + 2);
                if (closingIndex !== -1) {
                    const boldText = text.substring(charIndex + 2, closingIndex);
                    const boldElement = document.createElement('strong');
                    paragraphElement.appendChild(boldElement);
                    
                    // Recursive helper to type inside bold tags
                    let boldCharIndex = 0;
                    function typeBoldChar() {
                        if (boldCharIndex < boldText.length) {
                            boldElement.textContent += boldText.charAt(boldCharIndex);
                            boldCharIndex++;
                            setTimeout(typeBoldChar, typingSpeed);
                        } else {
                            charIndex = closingIndex + 2;
                            typeCharacter(text, paragraphElement, onComplete);
                        }
                    }
                    typeBoldChar();
                    return;
                }
            }
            paragraphElement.innerHTML += char;
            charIndex++;
            
            // Auto scroll container down during typing
            const scrollContainer = document.querySelector('.scrollable-card');
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
            setTimeout(() => {
                typeCharacter(text, paragraphElement, onComplete);
            }, typingSpeed);
        } else {
            onComplete();
        }
    }
    // ----------------------------------------------------
    // 10. PHOTO CAROUSEL / SLIDESHOW LOGIC
    // ----------------------------------------------------
    const carouselTrack = document.getElementById('carouselTrack');
    const slides = Array.from(carouselTrack.children);
    const nextButton = document.getElementById('nextSlideBtn');
    const prevButton = document.getElementById('prevSlideBtn');
    const dotsNav = document.getElementById('carouselDots');
    const dots = Array.from(dotsNav.children);
    let currentSlideIndex = 0;
    function updateCarouselPosition() {
        carouselTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        
        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlideIndex].classList.add('active');
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlideIndex].classList.add('active');
    }
    nextButton.addEventListener('click', () => {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        updateCarouselPosition();
    });
    prevButton.addEventListener('click', () => {
        currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        updateCarouselPosition();
    });
    // Handle dots click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlideIndex = index;
            updateCarouselPosition();
        });
    });
    // ----------------------------------------------------
    // 11. REPLAY / RESTART SYSTEM
    // ----------------------------------------------------
    const replayBtn = document.getElementById('replayBtn');
    
    replayBtn.addEventListener('click', () => {
        // Reset layout states
        bgMusic.pause();
        bgMusic.currentTime = 0;
        musicWidget.classList.remove('show');
        discIcon.classList.remove('fa-spin');
        
        letterPage.classList.remove('active');
        setTimeout(() => {
            letterPage.style.display = 'none';
            // Restore quiz box
            const quizBox = quizPage.querySelector('.quiz-box');
            quizBox.style.display = 'block';
            quizBox.style.opacity = '1';
            quizBox.style.transform = 'translateY(0)';
            countdownBox.classList.remove('active');
            
            // Reset Dodge Button style
            btnNo.style.position = 'static';
            btnNo.style.left = 'auto';
            btnNo.style.top = 'auto';
            
            coverPage.style.display = 'block';
            setTimeout(() => {
                coverPage.classList.add('active');
            }, 50);
        }, 500);
    });
});