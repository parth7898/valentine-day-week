document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // CONFIGURATION (Production Ready)
    // ============================================
    // To test a specific day locally, set useManualDate to true.
    // For Production (Vercel), always keep useManualDate = false.
    const useManualDate = false;
    const manualDate = '2026-02-07';

    // Date Logic Initialization (Uses Client-Side Browser Time/Timezone)
    const dateSource = useManualDate ? new Date(manualDate) : new Date();
    const currentDay = dateSource.getDate();
    const currentMonth = dateSource.getMonth() + 1; // Jan is 0

    // Note: 'new Date()' uses the user's local device time. 
    // This ensures the logic works correctly across different timezones globally on Vercel.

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
            "Sabra ka phal meetha hota hai 💕<br>Apna din bhi jaldi aayega ❤️",
            "Har din mohabbat ka hota hai,<br>bas tareekh badalne do ✨",
            "Thoda intezaar aur sahi,<br>pyaar ka jashn poora hoga 💖",
            "Dil tham ke baithiye,<br>ye pal bhi aayega! 🌹"
        ],
        past: [
            "Ye din toh guzar gaya...<br>Par yaadein hamesha rahengi! 💭",
            "Pyaar har din naya hota hai,<br>Aaj ke din ko jiyo! ✨",
            "Kal ki baat purani,<br>aaj likho nayi kahani! 💖"
        ]
    };

    // ============================================
    // CORE LOGIC (TEMPORARILY DISABLED DATE CHECK)
    // ============================================
    function updateHubState() {
        valentineWeek.forEach(item => {
            const card = document.getElementById(item.id);
            if (!card) return;

            // Clean Slate
            card.className = 'day-card';
            const newCard = card.cloneNode(true);
            card.parentNode.replaceChild(newCard, card);

            const badge = newCard.querySelector('.day-status');

            /* 
            // DATE LOGIC (SAVED FOR LATER)
            const isPast = (currentMonth > item.month) || (currentMonth === item.month && currentDay > item.day);
            const isToday = (currentMonth === item.month && currentDay === item.day);
            */

            // ALWAYS ACTIVE FOR NOW (Demo Mode)
            newCard.classList.add('active-day');
            newCard.setAttribute('href', item.link);

            if (currentMonth === item.month && currentDay === item.day) {
                badge.textContent = "TODAY";
                badge.className = "day-status badge bg-danger";
            } else {
                badge.textContent = "View Template";
                badge.className = "day-status badge bg-secondary";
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
