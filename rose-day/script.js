const btnAccept = document.getElementById('btn-accept');
const responseMsg = document.getElementById('response-msg');
const flower = document.querySelector('.flower');

btnAccept.addEventListener('click', () => {
    // 1. Trigger Rose Bloom
    flower.classList.add('blooming');

    // 2. Button Animation
    btnAccept.classList.add('pulse');
    btnAccept.innerHTML = "Accepted! 🌹";
    btnAccept.disabled = true;

    // 3. Show Romantic Message
    responseMsg.classList.add('show');

    // 4. Trigger Flower/Petal Burst
    burstPetals();
});

function burstPetals() {
    // Create a burst of 50 petals
    for (let i = 0; i < 50; i++) {
        setTimeout(createPetal, i * 50);
    }
}

function createPetal() {
    const container = document.getElementById('petals-container');
    if (!container) return;

    const petal = document.createElement('div');
    petal.classList.add('falling-petal');

    // Random Properties
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 4 + 3; // 3-7s
    const size = Math.random() * 20 + 10; // 10-30px
    const delay = Math.random() * 2;

    petal.style.left = `${startX}px`;
    petal.style.top = `-20px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;

    // Random color variation (shades of red and pink)
    const colors = ['#d90429', '#ef233c', '#ffccd5', '#ff8fa3', '#c9184a'];
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];

    // Add some rotation and depth
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    petal.style.zIndex = Math.random() > 0.5 ? '5' : '15'; // Some behind card, some in front

    container.appendChild(petal);

    // Cleanup
    setTimeout(() => {
        petal.remove();
    }, (duration + delay) * 1000);
}

// Start gentle falling petals automatically
setInterval(createPetal, 800);
