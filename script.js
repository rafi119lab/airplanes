// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Toggle Dark Mode
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        // Update button text
        if (body.classList.contains('dark-mode')) {
            themeToggle.textContent = 'Light Mode';
        } else {
            themeToggle.textContent = 'Dark Mode';
        }
    });

    // Simple Alert for CTA button
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('click', () => {
        alert('Buckle up! We are preparing more aviation content for you.');
    });
});
