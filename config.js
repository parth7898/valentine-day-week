const LOVED_ONE_NAME = "Vaishnavi";

document.addEventListener('DOMContentLoaded', () => {
    // Inject name into specific placeholders
    const nameElements = document.querySelectorAll('.recipient-name');
    nameElements.forEach(el => {
        el.textContent = LOVED_ONE_NAME;
    });

    // Also update titles if needed, or specific messages
    // Example: "Happy Valentine's Day" -> "Happy Valentine's Day, Anjali"
    // We can use a data attribute for more complex injections if needed
});
