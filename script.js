document.addEventListener('DOMContentLoaded', () => {
    // 1. Intro Animation Logic
    const openBtn = document.getElementById('open-invitation');
    const introOverlay = document.getElementById('intro-overlay');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');

    openBtn.addEventListener('click', () => {
        introOverlay.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        mainContent.classList.add('fade-in');
        
        // Start music on user interaction
        bgMusic.play().catch(e => console.log("Music play blocked by browser", e));
        
        setTimeout(() => {
            introOverlay.style.display = 'none';
        }, 1000);
    });

    // 2. Countdown Timer
    const targetDate = new Date('June 12, 2026 18:00:00').getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days < 10 ? '0' + days : days;
        document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

        if (difference < 0) {
            clearInterval(timerInterval);
            document.getElementById('countdown').innerHTML = "<h3>¡Llegó el gran día!</h3>";
        }
    };

    const timerInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    // 3. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll, .event-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // 4. Music Control Toggle
    const musicToggle = document.getElementById('music-toggle');
    const musicIcon = musicToggle.querySelector('i');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicIcon.classList.remove('fa-play');
            musicIcon.classList.add('fa-music');
            musicToggle.classList.add('playing');
        } else {
            bgMusic.pause();
            musicIcon.classList.remove('fa-music');
            musicIcon.classList.add('fa-play');
            musicToggle.classList.remove('playing');
        }
    });

    // 5. RSVP WhatsApp Integration
    const rsvpForm = document.getElementById('rsvp-form');
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('rsvp-name').value;
        const count = document.getElementById('rsvp-count').value;
        const note = document.getElementById('rsvp-note').value;
        const phoneNumber = "1234567890"; // Reemplazar con el número real de Amelia
        
        let message = `¡Hola Amelia! 🌟 Confirmo mi asistencia a tu fiesta de 15 años.\n\n`;
        message += `👤 *Nombre:* ${name}\n`;
        message += `👥 *Personas:* ${count}\n`;
        if (note) {
            message += `📝 *Nota:* ${note}\n`;
        }
        message += `\n¡Estoy muy feliz de compartir este día contigo! ✨`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});
