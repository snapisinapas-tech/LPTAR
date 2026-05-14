const names = [
    "Sarah M.", "Michael T.", "Jessica R.", "David L.", "Amanda C.",
    "Robert K.", "Emily W.", "John D.", "Melissa B.", "James P.",
    "Ashley S.", "Christopher H.", "Matthew N.", "Lauren G.", "Joshua F."
];
const locations = [
    "New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX",
    "Phoenix, AZ", "Philadelphia, PA", "San Antonio, TX", "San Diego, CA",
    "Dallas, TX", "Austin, TX", "Seattle, WA", "Denver, CO", "Miami, FL",
    "Atlanta, GA", "Boston, MA"
];

function showNotification() {
    const toast = document.getElementById('social-proof-toast');
    const nameEl = document.getElementById('toast-name');
    const locationEl = document.getElementById('toast-location');

    // Select random name and location
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];

    // Update DOM
    nameEl.textContent = randomName;
    locationEl.textContent = randomLocation;

    // Show toast
    toast.classList.add('show');

    // Hide toast after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

function scheduleNextNotification() {
    // Random delay between 6 to 15 seconds
    const delay = Math.floor(Math.random() * (15000 - 6000 + 1)) + 6000;
    setTimeout(() => {
        showNotification();
        scheduleNextNotification();
    }, delay);
}

// Start sequence: Initial delay of 2.5 seconds before first notification
setTimeout(() => {
    showNotification();
    scheduleNextNotification();
}, 2500);

// CTA Button Click Handler (Obfuscated URL to hide from Inspect Element)
document.getElementById('claim-btn').addEventListener('click', function () {

    const _0x1a2b = atob('aHR0cHM6Ly9saW5rdGhlbS5uZXQvYWZmX2M/b2ZmZXJfaWQ9MTM4MSZhZmZfaWQ9Mzk2MjA=');
    window.location.href = _0x1a2b;
});
