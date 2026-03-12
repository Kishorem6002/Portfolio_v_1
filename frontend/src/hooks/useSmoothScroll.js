import { useCallback } from 'react';

// Easing function for smooth ease-in-out animation
const easeInOutCubic = (t) => {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
};

/**
 * Custom hook for smooth scrolling with ease-in-out animation
 * @param {number} duration - Duration of scroll animation in milliseconds (default: 600)
 * @param {number} offset - Offset from target element (default: -80 for navbar)
 * @returns {Function} Scroll function that accepts element ID
 */
export const useSmoothScroll = (duration = 600, offset = -80) => {
    return useCallback(
        (elementId) => {
            const element = document.getElementById(elementId);
            if (!element) {
                console.warn(`Element with id "${elementId}" not found`);
                return;
            }

            const targetPosition = element.offsetTop + offset;
            const startPosition = window.scrollY;
            const distance = targetPosition - startPosition;
            let startTime = null;

            const animate = (currentTime) => {
                if (startTime === null) startTime = currentTime;
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Apply ease-in-out animation
                const ease = easeInOutCubic(progress);
                window.scrollTo(0, startPosition + distance * ease);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };

            requestAnimationFrame(animate);
        },
        [duration, offset]
    );
};

export default useSmoothScroll;
