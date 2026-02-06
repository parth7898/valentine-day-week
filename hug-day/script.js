const btnHug = document.getElementById('btn-send-hug');
const hugSentMsg = document.getElementById('hug-sent');
const emojiHug = document.querySelector('.emoji-hug');

btnHug.addEventListener('click', () => {
    // 1. Trigger Animation
    triggerHugAnimation();

    // 2. Button Visual Change
    btnHug.innerHTML = "Hug Sent! 🤗❤️";
    btnHug.disabled = true;
    btnHug.classList.remove('pulse-vibrate');

    // 3. Show Message
    hugSentMsg.classList.remove('hidden');
    hugSentMsg.classList.add('fade-in');

    // 4. Extra Sparkle
    spawnHearts();
});

function triggerHugAnimation() {
    // Warm Background Glow
    document.body.classList.add('warm-glow-active');

    // Emoji Zoom/Bounce
    emojiHug.style.animation = 'hug-zoom 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    setTimeout(() => {
        document.body.classList.remove('warm-glow-active');
        emojiHug.style.animation = 'squeeze 2s infinite ease-in-out';
    }, 3000);
}

function spawnHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.className = 'floating-heart';
            heart.style.left = (Math.random() * 80 + 10) + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }, i * 150);
    }
}

// Initial pulse for the button is handled by CSS
btnHug.classList.add('pulse-vibrate');
