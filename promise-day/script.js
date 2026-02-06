// Minimal script for Promise Day
// Maybe add a pen signing animation?

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.promise-list li');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 500 + (index * 300));
    });
});
