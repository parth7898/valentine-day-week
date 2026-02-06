function hugTeddy() {
    const card = document.querySelector('.teddy-card');
    card.classList.add('cheer');

    document.getElementById('hug-effect').classList.remove('d-none');

    // Add floating hearts
    for (let i = 0; i < 10; i++) {
        createHeart();
    }

    setTimeout(() => {
        card.classList.remove('cheer');
    }, 500);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.transform = 'translate(-50%, -50%)';

    const tx = (Math.random() - 0.5) * 200;
    const ty = -Math.random() * 200;

    heart.animate([
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.2 },
        { transform: `translate(${tx}px, ${ty}px) scale(0.5)`, opacity: 0 }
    ], {
        duration: 1500,
        easing: 'ease-out'
    });

    document.querySelector('.teddy-card').appendChild(heart);
}
