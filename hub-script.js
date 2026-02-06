document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // CONFIGURATION (Production & Test Mode)
    // ============================================
    // 🚀 PRODUCTION: Always set useManualTestDate to false before deploying to Vercel
    const useManualTestDate = false;           // Set to false to use your system's real date
    const manualTestDate = '2026-02-08';

    // Date Initialization (Safe for Vercel Client-Side Logic)
    const dateSource = useManualTestDate ? new Date(manualTestDate) : new Date();

    // Debugging: Extraction of Day and Month
    const currentDay = dateSource.getDate();
    const currentMonth = dateSource.getMonth() + 1; // getMonth() is 0-indexed (Jan=0, Feb=1)

    console.log("--- DATE DEBUGGER ---");
    console.log("Full Date Object:", dateSource.toString());
    console.log("Extracted Day:", currentDay);
    console.log("Extracted Month:", currentMonth);
    console.log("---------------------");

    // ============================================
    // DATA MAPPING
    // ============================================
    const valentineWeek = [
        { day: 7, month: 2, id: 'card-rose', link: 'rose-day/index.html' },
        { day: 8, month: 2, id: 'card-propose', link: 'propose-day/index.html' },
        { day: 9, month: 2, id: 'card-chocolate', link: 'chocolate-day/index.html' },
        { day: 10, month: 2, id: 'card-teddy', link: 'teddy-day/index.html' },
        { day: 11, month: 2, id: 'card-promise', link: 'promise-day/index.html' },
        { day: 12, month: 2, id: 'card-hug', link: 'hug-day/index.html' },
        { day: 13, month: 2, id: 'card-kiss', link: 'kiss-day/index.html' },
        { day: 14, month: 2, id: 'card-valentine', link: 'valentine-day/index.html' }
    ];

    const shayaris = {
        future: [
            "Sabra ka phal meetha hota hai 💕<br>Apna din bhi jaldi aayega ✨",
            "Har din mohabbat ka hota hai,<br>bas tareekh badalne do ❤️",
            "Thoda intezaar aur sahi,<br>pyaar ka jashn poora hoga 💖",
            "Dil tham ke baithiye,<br>ye pal bhi aayega! 🌹"
        ]
    };

    // ============================================
    // CORE HUB LOGIC
    // ============================================
    function updateHubState() {
        valentineWeek.forEach(item => {
            const card = document.getElementById(item.id);
            if (!card) return;

            // 1. Reset card state (Clean Slate)
            card.className = 'day-card';
            const newCard = card.cloneNode(true);
            card.parentNode.replaceChild(newCard, card);

            const badge = newCard.querySelector('.day-status');

            // 2. Date Comparison
            const isToday = (currentMonth === item.month && currentDay === item.day);
            const isPast = (currentMonth > item.month) || (currentMonth === item.month && currentDay > item.day);

            // 3. Apply State & Logic
            if (isToday) {
                // TODAY: Enabled, Pulse Effect, Direct Link
                newCard.classList.add('active-day');
                newCard.setAttribute('href', item.link);
                badge.textContent = "TODAY";
                badge.className = "day-status badge bg-danger";
            }
            else if (isPast) {
                // PAST: Enabled, Static Style, Direct Link
                newCard.classList.add('past-day');
                newCard.setAttribute('href', item.link);
                badge.textContent = "Celebrated";
                badge.className = "day-status badge bg-secondary";
            }
            else {
                // FUTURE: Disabled, Locked Icon, Popup Listener
                newCard.classList.add('locked-day');
                newCard.removeAttribute('href');
                badge.textContent = "Upcoming";
                badge.className = "day-status badge bg-dark";

                // Add Lock Visual
                const lock = document.createElement('i');
                lock.className = 'fas fa-lock lock-icon';
                newCard.appendChild(lock);

                // Add Popup Click Handler
                newCard.addEventListener('click', (e) => {
                    e.preventDefault();
                    showPopup('future');
                });
            }
        });
    }

    // ============================================
    // POPUP CONTROL
    // ============================================
    const modalOverlay = document.getElementById('locked-modal');
    const modalText = modalOverlay.querySelector('.modal-text');
    const modalTitle = modalOverlay.querySelector('h3');
    const closeBtn = modalOverlay.querySelector('.modal-btn');

    function showPopup(type) {
        let texts = shayaris.future;
        let title = "Love Always ✨"; // Neutral replacement for "Love You" type greetings

        // Pick random text
        const randomText = texts[Math.floor(Math.random() * texts.length)];
        modalText.innerHTML = `"${randomText}"`;
        modalTitle.textContent = title;

        modalOverlay.classList.add('show');
    }

    // Close Events
    closeBtn.addEventListener('click', () => modalOverlay.classList.remove('show'));
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('show');
    });

    // Run Logic
    updateHubState();

});
