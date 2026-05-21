/* ==========================================================================
   INTERACTIVE LOGIC - ROMANTIC BIRTHDAY WEB
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // 1. DATE DISPLAY ONLY
    // ----------------------------------------------------
    const today = new Date();

    const monthsId = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const currentDate =
        `${today.getDate()} ${monthsId[today.getMonth()]} ${today.getFullYear()}`;

    document.getElementById('currentDateStr').textContent = currentDate;

    // ----------------------------------------------------
    // 2. BACKGROUND PARTICLES SYSTEM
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

            const colors = [
                '#ff4d79',
                '#ff94b8',
                '#ffccd5',
                '#ffffff',
                '#e0b0ff'
            ];

            this.color = colors[Math.floor(Math.random() * colors.length)];

            this.type = Math.random() > 0.4 ? 'heart' : 'circle';
        }

        update() {

            this.y -= this.speedY;
            this.x += this.speedX;

            this.opacity -= this.fadeSpeed;

            if (
                this.opacity <= 0 ||
                this.y < -20 ||
                this.x < -20 ||
                this.x > width + 20
            ) {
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

                ctx.moveTo(x, y + d / 4);

                ctx.quadraticCurveTo(x, y, x + d / 2, y);
                ctx.quadraticCurveTo(x + d, y, x + d, y + d / 3);
                ctx.quadraticCurveTo(
                    x + d,
                    y + (d * 2) / 3,
                    x + d / 2,
                    y + d
                );

                ctx.quadraticCurveTo(
                    x,
                    y + (d * 2) / 3,
                    x,
                    y + d / 3
                );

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
    // 3. BACKGROUND MUSIC
    // ----------------------------------------------------
    const bgMusic = document.getElementById('bgMusic');
    const musicWidget = document.getElementById('musicWidget');
    const musicToggleBtn = document.getElementById('musicToggleBtn');

    const discIcon = musicWidget.querySelector('.music-icon i');

    function playMusic() {

        bgMusic.play().then(() => {

            musicWidget.classList.add('show');

            discIcon.classList.add('fa-spin');

            musicToggleBtn.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

        }).catch(err => {

            console.log("Audio autoplay prevented.", err);

        });
    }

    function toggleMusic() {

        if (bgMusic.paused) {

            bgMusic.play();

            discIcon.classList.add('fa-spin');

            musicToggleBtn.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

        } else {

            bgMusic.pause();

            discIcon.classList.remove('fa-spin');

            musicToggleBtn.innerHTML =
                '<i class="fa-solid fa-play"></i>';
        }
    }

    musicToggleBtn.addEventListener('click', toggleMusic);

    // ----------------------------------------------------
    // 4. PAGE TRANSITIONS
    // ----------------------------------------------------
    const coverPage = document.getElementById('coverPage');
    const quizPage = document.getElementById('quizPage');
    const letterPage = document.getElementById('letterPage');

    const startBtn = document.getElementById('startBtn');
    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');

    function goToQuiz() {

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
    // 5. DODGING BUTTON
    // ----------------------------------------------------
    const btnNo = document.getElementById('btnNo');
    const btnYes = document.getElementById('btnYes');

    const quizCard = quizPage.querySelector('.glass-card');

    function dodgeButton() {

        const cardRect = quizCard.getBoundingClientRect();
        const btnRect = btnNo.getBoundingClientRect();

        const maxX = cardRect.width - btnRect.width - 30;
        const maxY = cardRect.height - btnRect.height - 30;

        let randomX = Math.random() * maxX + 15;
        let randomY = Math.random() * maxY + 15;

        btnNo.style.position = 'absolute';

        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
    }

    btnNo.addEventListener('mouseenter', dodgeButton);

    btnNo.addEventListener('touchstart', (e) => {

        e.preventDefault();

        dodgeButton();
    });

    // ----------------------------------------------------
    // 6. YES BUTTON = DIRECT LETTER
    // ----------------------------------------------------
    btnYes.addEventListener('click', () => {

        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });

        revealLetter();
    });

    // ----------------------------------------------------
    // 7. REVEAL LETTER
    // ----------------------------------------------------
    function revealLetter() {

        quizPage.classList.remove('active');

        setTimeout(() => {

            quizPage.style.display = 'none';

            letterPage.style.display = 'block';

            setTimeout(() => {

                letterPage.classList.add('active');

                triggerContinuousConfetti();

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
    // 8. TYPEWRITER EFFECT
    // ----------------------------------------------------
    const romanticText = [

        "Hai Sayang... 💖",

        "Selamat ulang tahun ya! Hari ini adalah hari terfavoritku di sepanjang tahun, karena di tanggal inilah semesta melahirkan sosok paling istimewa, manis, dan luar biasa penyayang: **KAMU**.",

        "Aku hanya ingin mengucapkan terima kasih. Terima kasih sudah bersedia lahir ke dunia.",

        "Aku sayang kamu hari ini, besok, dan selamanya. 🌹💖"
    ];

    let typingSpeed = 45;

    let textIndex = 0;
    let charIndex = 0;

    const typedTextContainer =
        document.getElementById('typedText');

    function startTypewriter() {

        typedTextContainer.innerHTML = '';

        textIndex = 0;
        charIndex = 0;

        typeNextParagraph();
    }

    function typeNextParagraph() {

        if (textIndex < romanticText.length) {

            const paragraph = document.createElement('p');

            paragraph.style.marginBottom = '1.5rem';

            typedTextContainer.appendChild(paragraph);

            typeCharacter(
                romanticText[textIndex],
                paragraph,
                () => {

                    textIndex++;
                    charIndex = 0;

                    setTimeout(typeNextParagraph, 700);
                }
            );

        } else {

            const heart = document.createElement('span');

            heart.className = 'typed-cursor';

            typedTextContainer.appendChild(heart);
        }
    }

    function typeCharacter(text, paragraphElement, onComplete) {

        if (charIndex < text.length) {

            let char = text.charAt(charIndex);

            paragraphElement.innerHTML += char;

            charIndex++;

            const scrollContainer =
                document.querySelector('.scrollable-card');

            scrollContainer.scrollTop =
                scrollContainer.scrollHeight;

            setTimeout(() => {

                typeCharacter(
                    text,
                    paragraphElement,
                    onComplete
                );

            }, typingSpeed);

        } else {

            onComplete();
        }
    }

    // ----------------------------------------------------
    // 9. CAROUSEL
    // ----------------------------------------------------
    const carouselTrack =
        document.getElementById('carouselTrack');

    const slides =
        Array.from(carouselTrack.children);

    const nextButton =
        document.getElementById('nextSlideBtn');

    const prevButton =
        document.getElementById('prevSlideBtn');

    const dotsNav =
        document.getElementById('carouselDots');

    const dots =
        Array.from(dotsNav.children);

    let currentSlideIndex = 0;

    function updateCarouselPosition() {

        carouselTrack.style.transform =
            `translateX(-${currentSlideIndex * 100}%)`;

        slides.forEach(slide =>
            slide.classList.remove('active')
        );

        slides[currentSlideIndex]
            .classList.add('active');

        dots.forEach(dot =>
            dot.classList.remove('active')
        );

        dots[currentSlideIndex]
            .classList.add('active');
    }

    nextButton.addEventListener('click', () => {

        currentSlideIndex =
            (currentSlideIndex + 1) % slides.length;

        updateCarouselPosition();
    });

    prevButton.addEventListener('click', () => {

        currentSlideIndex =
            (currentSlideIndex - 1 + slides.length)
            % slides.length;

        updateCarouselPosition();
    });

    dots.forEach((dot, index) => {

        dot.addEventListener('click', () => {

            currentSlideIndex = index;

            updateCarouselPosition();
        });
    });

    // ----------------------------------------------------
    // 10. REPLAY
    // ----------------------------------------------------
    const replayBtn =
        document.getElementById('replayBtn');

    replayBtn.addEventListener('click', () => {

        bgMusic.pause();

        bgMusic.currentTime = 0;

        musicWidget.classList.remove('show');

        discIcon.classList.remove('fa-spin');

        letterPage.classList.remove('active');

        setTimeout(() => {

            letterPage.style.display = 'none';

            const quizBox =
                quizPage.querySelector('.quiz-box');

            quizBox.style.display = 'block';

            quizBox.style.opacity = '1';

            quizBox.style.transform = 'translateY(0)';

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
