/** Reduced motion and sound, remembered for the visit. */
export const MOTION_CHANGE = 'motion:change', SOUND_CHANGE = 'sound:change';
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => window.dispatchEvent(new Event(MOTION_CHANGE)));
let sound = false;
export const soundEnabled = () => sound;
export const toggleSound = () => { sound = !sound; window.dispatchEvent(new Event(SOUND_CHANGE)); return sound; };
