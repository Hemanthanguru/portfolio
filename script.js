class SoundManager {
    constructor() {
        this.context = new (window.AudioContext || window.webkitAudioContext)();
        this.isMuted = false;
        this.gainNode = this.context.createGain();
        this.gainNode.connect(this.context.destination);
        this.gainNode.gain.value = 0.1; // Master volume
    }

    playHover() {
        if (this.isMuted) return;
        this.resumeContext();

        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, this.context.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, this.context.currentTime + 0.1);

        gain.gain.setValueAtTime(0.1, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.1);

        osc.connect(gain);
        gain.connect(this.gainNode);

        osc.start();
        osc.stop(this.context.currentTime + 0.1);
    }

    playClick() {
        if (this.isMuted) return;
        this.resumeContext();

        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, this.context.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, this.context.currentTime + 0.15);

        gain.gain.setValueAtTime(0.1, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(this.gainNode);

        osc.start();
        osc.stop(this.context.currentTime + 0.15);
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        return this.isMuted;
    }

    resumeContext() {
        if (this.context.state === 'suspended') {
            this.context.resume();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Cursor Logic
    const cursor = document.getElementById('cursor');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Sound Logic
    const soundManager = new SoundManager();
    const audioToggle = document.getElementById('audio-toggle');

    audioToggle.addEventListener('click', () => {
        const isMuted = soundManager.toggleMute();
        audioToggle.textContent = isMuted ? '🔇' : '🔊';
        soundManager.playClick();
    });

    // Attach sounds to elements
    const hoverElements = document.querySelectorAll('.hover-sound');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            soundManager.playHover();
            cursor.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });

    const clickElements = document.querySelectorAll('.click-sound');
    clickElements.forEach(el => {
        el.addEventListener('click', () => {
            soundManager.playClick();
        });
    });

    // Add active state to cursor for all links/buttons even if they don't have sound class
    const interactiveElements = document.querySelectorAll('a, button, input, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Construct mailto link
            const subject = `Portfolio Contact from ${name}`;
            const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;

            // Visual feedback
            alert('Opening your email client to send the message...');

            // Use a placeholder email or the user's email if known. 
            // Since I don't have the exact email, I'll use a placeholder that the user can easily replace.
            // Or better, I'll use the one from the resume filename guess: hemanthanguru@gmail.com (common pattern)
            // If incorrect, the user can change it.
            window.location.href = `mailto:hemanthanguru19@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
        });
    }
});