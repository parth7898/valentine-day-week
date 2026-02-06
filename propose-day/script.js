document.getElementById('btn-propose').addEventListener('click', function () {
    this.style.display = 'none';
    const response = document.getElementById('response-msg');
    response.classList.remove('hidden');
    response.classList.add('visible');

    // Confetti / Sparkle Effect
    for (let i = 0; i < 50; i++) {
        createSparkle();
    }
});

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.width = '10px';
    sparkle.style.height = '10px';
    sparkle.style.background = '#ffd700';
    sparkle.style.borderRadius = '50%';
    sparkle.style.left = '50%';
    sparkle.style.top = '50%';
    sparkle.style.boxShadow = '0 0 10px gold';

    // Random Direction
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 100 + 50;

    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;

    sparkle.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
    ], {
        duration: 1000 + Math.random() * 1000,
        easing: 'cubic-bezier(0, .9, .57, 1)',
        fill: 'forwards'
    });

    document.querySelector('.proposal-box').appendChild(sparkle);
}
