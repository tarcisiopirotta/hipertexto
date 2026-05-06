document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const scrollContainer = document.querySelector('.scroll-container');
    const progressBar = document.getElementById('progress-bar');

    // Update Progress Bar
    scrollContainer.addEventListener('scroll', () => {
        const scrollTop = scrollContainer.scrollTop;
        const scrollHeight = scrollContainer.scrollHeight - scrollContainer.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercentage + '%';
    });

    // Intersection Observer for Animations
    const observerOptions = {
        root: scrollContainer,
        rootMargin: '0px',
        threshold: 0.4 // Trigger when 40% of the slide is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Handle staggered animations if needed
                const staggeredElements = entry.target.querySelectorAll('[style*="--delay"]');
                staggeredElements.forEach(el => {
                    el.style.animationDelay = el.style.getPropertyValue('--delay');
                });
            } else {
                // Optional: remove 'active' to re-animate when scrolling back up
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    slides.forEach(slide => {
        observer.observe(slide);
    });
});
