// 1. Grab every button inside a .profile card (ignores .join-btn)
const chooseButtons = document.querySelectorAll('.profile button');

// 2. Loop through each button and attach a click listener
chooseButtons.forEach((button) => {
    button.addEventListener('click', () => {
        // Find the .profile card that holds this clicked button
        const card = button.closest('.profile');

        // Toggle the .selected CSS class on and off
        card.classList.toggle('selected');

        // Swap the button text based on whether .selected is active
        if (card.classList.contains('selected')) {
            button.textContent = 'Selected ✓';
        } else {
            button.textContent = 'Choose me';
        }
    });
});
