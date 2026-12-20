document.addEventListener('DOMContentLoaded', () => {
    const projectLinks = document.querySelectorAll('.project-link-card');
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const destinationId = link.getAttribute('href');
            if (destinationId.startsWith('#') && destinationId.length > 1) {
                e.preventDefault();
                const elementTarget = document.querySelector(destinationId);
                if (elementTarget) {
                    elementTarget.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
