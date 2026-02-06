function blowKiss() {
    const btn = document.querySelector('.btn-kiss');

    // Create multiple lips
    for (let i = 0; i < 15; i++) {
        setTimeout(createKiss, i * 100);
    }
}

function createKiss() {
    const icons = ['✨', '💖', '💕', '❤️', '🌸'];
    const kiss = document.createElement('div');
    kiss.classList.add('flying-kiss');
    kiss.textContent = icons[Math.floor(Math.random() * icons.length)];

    // Start from center
    kiss.style.left = '50%';
    kiss.style.top = '50%';

    // Random spread
    const spreadX = (Math.random() - 0.5) * 400;

    kiss.style.setProperty('--tx', `${spreadX}px`); // We can use CSS var or just animate via JS API

    // Let's use WAAPI for better control than simple keyframes if we want spread
    kiss.animate([
        { transform: 'translate(-50%, -50%) scale(0.5)', opacity: 0 },
        { transform: `translate(calc(-50% + ${spreadX}px), -300px) scale(1.5)`, opacity: 1, offset: 0.5 },
        { transform: `translate(calc(-50% + ${spreadX}px), -600px) scale(1)`, opacity: 0 }
    ], {
        duration: 2000,
        easing: 'ease-out'
    });

    document.querySelector('.kisses-container').appendChild(kiss);

    setTimeout(() => kiss.remove(), 2000);
}
