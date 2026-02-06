function unwrapChocolate() {
    document.getElementById('hidden-msg').classList.remove('d-none');

    // Create extra falling chocolates
    for (let i = 0; i < 30; i++) {
        setTimeout(createItem, i * 150);
    }
}

function createItem() {
    const items = ['🍫', '🍬', '🍩', '🍪', '🤎'];
    const item = document.createElement('div');
    item.classList.add('falling-choco');
    item.textContent = items[Math.floor(Math.random() * items.length)];

    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 3 + 2;

    item.style.left = `${startX}px`;
    item.style.animationDuration = `${duration}s`;

    document.querySelector('.chocolate-rain').appendChild(item);

    setTimeout(() => item.remove(), duration * 1000);
}

// Start rain
setInterval(createItem, 500);
