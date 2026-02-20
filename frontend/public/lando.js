// 1. Import Rive (v2.7.0 uses a default export — destructure from it)
import rive from 'https://cdn.jsdelivr.net/npm/@rive-app/canvas@2.7.0/+esm';
const { Rive, Layout, Fit, Alignment } = rive;

// 2. Constants extracted from Lando's source
const SWIPE_THRESHOLD = Math.min(Math.round(0.04 * window.innerWidth), 40);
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

// 4. Swipe Logic (The Interaction)
let startX = 0;
let isLocked = false;
let isDragging = false;

function handleStart(clientX) {
    startX = clientX;
}

function handleMove(clientX) {
    if (isLocked) return;

    const deltaX = clientX - startX;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        if (deltaX > 0) {
            revealLayer.classList.add('is-revealed');
        } else {
            revealLayer.classList.remove('is-revealed');
        }
    }
}

// Event Listeners
window.addEventListener('touchstart', (e) => handleStart(e.touches[0].clientX), { passive: true });
window.addEventListener('touchmove', (e) => handleMove(e.touches[0].clientX), { passive: true });
window.addEventListener('mousedown', (e) => { isDragging = true; handleStart(e.clientX); });
window.addEventListener('mousemove', (e) => { if (isDragging) handleMove(e.clientX); });
window.addEventListener('mouseup', () => isDragging = false);

// Button Toggle
triggerBtn.addEventListener('click', () => {
    isLocked = !isLocked;
    triggerBtn.querySelector('span').innerText = isLocked ? 'LOCKED' : 'TAP TO LOCK';
});

// Handle resize so the helmet stays sharp
window.addEventListener('resize', () => r.resizeDrawingSurfaceToCanvas());
