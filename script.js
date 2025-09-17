document.addEventListener('DOMContentLoaded', () => {

    // --- On-Load Animations for Hero Section Elements ---
    const heroElements = document.querySelectorAll('.hero-content .animate-in-onload');
    heroElements.forEach((el, index) => {
        // Apply staggered delay for initial entrance animation
        setTimeout(() => {
            el.classList.add('is-visible');
        }, 200 + (index * 150)); // Start after 200ms, then stagger by 150ms
    });

    // --- On-Scroll Animations for Sections and Feature Cards ---
    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const generalObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'is-visible' to the section itself
                entry.target.classList.add('is-visible');
                
                // If the visible element is the 'features' section, trigger card animations
                if (entry.target.classList.contains('features')) {
                    const featureCards = entry.target.querySelectorAll('.feature-card');
                    featureCards.forEach((card, index) => {
                        // Set a custom CSS property for staggered delay on each card
                        card.style.setProperty('--stagger-delay', `${index * 0.15}s`);
                        card.classList.add('is-visible'); // Trigger card animation
                    });
                }
                // Optional: Stop observing once the element and its children (if any) are visible
                // observer.unobserve(entry.target); 
            } else {
                // Optional: Remove 'is-visible' when element scrolls out of view
                // entry.target.classList.remove('is-visible');
                // if (entry.target.classList.contains('features')) {
                //     const featureCards = entry.target.querySelectorAll('.feature-card');
                //     featureCards.forEach((card) => {
                //         card.classList.remove('is-visible');
                //     });
                // }
            }
        });
    }, observerOptions);

    // Observe all sections and feature cards with the `animate-on-scroll` class
    document.querySelectorAll('section.animate-on-scroll, .feature-card.animate-on-scroll').forEach(el => {
        generalObserver.observe(el);
    });
});