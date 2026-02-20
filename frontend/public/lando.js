// 1. Import Rive (v2.7.0 default export — destructure from it)
import rive from 'https://cdn.jsdelivr.net/npm/@rive-app/canvas@2.7.0/+esm';
const { Rive, Layout, Fit, Alignment } = rive;

// 2. DOM References
const canvas = document.getElementById('lando-helmet-canvas');
const revealLayer = document.getElementById('reveal-target');
const triggerBtn = document.getElementById('swipe-trigger');

// 3. Initialize the Helmet (The "Reef" file)
const r = new Rive({
    src: '/reef.riv',
    canvas: canvas,
    layout: new Layout({
        fit: Fit.Contain,
        alignment: Alignment.Center,
    }),
    autoplay: true,
    stateMachines: canvas.dataset.riveStateMachine,
    useDevicePixelRatio: true,
    onLoad: () => {
        r.resizeDrawingSurfaceToCanvas();
    },
});

// 4. Interaction State
let isLocked = false;

// 5. DESKTOP: Hover/mousemove reveal — no click required
//    Mouse right of center → reveal, left of center → hide
window.addEventListener('mousemove', (e) => {
    if (isLocked) return;
    if (e.clientX > window.innerWidth * 0.5) {
        revealLayer.classList.add('is-revealed');
    } else {
        revealLayer.classList.remove('is-revealed');
    }
});

// 6. MOBILE: Touch swipe (preserved — still needs drag gesture on touch)
const SWIPE_THRESHOLD = Math.min(Math.round(0.04 * window.innerWidth), 40);
let startX = 0;

window.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (isLocked) return;
    const deltaX = e.touches[0].clientX - startX;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        if (deltaX > 0) {
            revealLayer.classList.add('is-revealed');
        } else {
            revealLayer.classList.remove('is-revealed');
        }
    }
}, { passive: true });

// 7. Lock/Unlock Toggle
triggerBtn.addEventListener('click', () => {
    isLocked = !isLocked;
    triggerBtn.querySelector('span').innerText = isLocked ? 'LOCKED' : 'TAP TO LOCK';
    // Reset reveal when locking
    if (isLocked) {
        revealLayer.classList.remove('is-revealed');
    }
});

// 8. Keep canvas sharp on resize
window.addEventListener('resize', () => r.resizeDrawingSurfaceToCanvas());
