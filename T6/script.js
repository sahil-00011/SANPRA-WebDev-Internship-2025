// Get necessary DOM elements
const progressBar = document.getElementById('progressBar');
const progressValueDisplay = document.getElementById('progressValue');
const inputPercentage = document.getElementById('inputPercentage');

/**
 * Updates the visual progress bar and text display.
 * @param {number} percentage - The new percentage value (0 to 100).
 */
function updateProgressBar(percentage) {
    // 1. **CSS Control:** Update the 'width' style of the progress bar element.
    // The CSS transition property handles the smooth animation between the old and new width.
    progressBar.style.width = percentage + '%';
    
    // 2. **Text Control:** Update the displayed percentage text.
    progressValueDisplay.textContent = percentage + '%';
}

/**
 * Event handler function called when the user changes the input field.
 * @param {string} inputValue - The value from the input field.
 */
function updateProgressFromInput(inputValue) {
    // Convert the string input value to an integer
    let percentage = parseInt(inputValue);

    // Input Validation: Ensure the value is between 0 and 100
    if (isNaN(percentage) || percentage < 0) {
        percentage = 0;
    } else if (percentage > 100) {
        percentage = 100;
    }
    
    // Optional: Re-set the input value if it was outside the allowed range
    inputPercentage.value = percentage;

    // Call the main update function
    updateProgressBar(percentage);
}

// --- Initialization ---

// Set the initial state when the page loads
window.onload = function() {
    const initialValue = inputPercentage.value;
    updateProgressBar(initialValue);
};