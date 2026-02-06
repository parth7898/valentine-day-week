document.addEventListener('DOMContentLoaded', () => {
    // Buttons
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');

    // Sections
    const proposalCard = document.getElementById('proposal-card');
    const loveSection = document.getElementById('love-section');

    // ==========================================
    // "YES" BUTTON INTERACTION
    // ==========================================
    btnYes.addEventListener('click', () => {
        // 1. Confetti Explosion
        createConfetti();

        // 2. Hide Proposal Card
        proposalCard.style.animation = 'fadeOutUp 1s forwards';

        // 3. Show Love Section after delay
        setTimeout(() => {
            proposalCard.classList.add('d-none'); // Remove from flow
            loveSection.classList.remove('d-none');
        }, 800);
    });

    // ==========================================
    // "MAYBE LATER" BUTTON INTERACTION (Runaway)
    // ==========================================

    // Function to move button randomly
    const moveButton = () => {
        // Calculate random positions within viewport window
        // Keep a buffer of 50px from edges to prevent disappearing
        const x = Math.random() * (window.innerWidth - btnNo.offsetWidth - 100) + 50;
        const y = Math.random() * (window.innerHeight - btnNo.offsetHeight - 100) + 50;

        // Add class to make it fixed/absolute if not already
        if (!btnNo.classList.contains('btn-runaway')) {
            btnNo.classList.add('btn-runaway');
        }

        btnNo.style.left = `${x}px`;
        btnNo.style.top = `${y}px`;
    };

    // Events to trigger runaway
    btnNo.addEventListener('mouseover', moveButton);
    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton();
    });

    // Touch support for mobile
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButton();
    });

    // ==========================================
    // CONFETTI LOGIC
    // ==========================================
    function createConfetti() {
        const colors = ['#ff4d6d', '#ff8fa3', '#ffb3c1', '#fff0f3', '#fff'];

        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            // Random Properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100; // 0 to 100vw
            const animDuration = Math.random() * 3 + 2; // 2s to 5s
            const size = Math.random() * 10 + 5;

            confetti.style.backgroundColor = color;
            confetti.style.left = `${left}vw`;
            confetti.style.top = `-10px`;
            confetti.style.animationDuration = `${animDuration}s`;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;

            document.body.appendChild(confetti);

            // Cleanup
            setTimeout(() => {
                confetti.remove();
            }, animDuration * 1000);
        }
    }

    // Add fadeOutUp animation style dynamically if not present
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes fadeOutUp {
            to {
                opacity: 0;
                transform: translateY(-50px);
            }
        }
    `;
    document.head.appendChild(styleSheet);
});
