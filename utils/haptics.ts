/**
 * Triggers haptic feedback using the Vibration API.
 * Note: This primarily works on Android devices. iOS Safari does not support navigator.vibrate.
 * We have increased durations to ensure they register on devices with higher latency motors.
 */
export const triggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'success' | 'error' = 'light') => {
  // Check if navigator is available and if vibration is supported
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;

  try {
    // Browsers require a user gesture (click/tap) to trigger vibration.
    // We increase durations because some motors have high start-up latency (esp. < 20ms)
    switch (type) {
      case 'light':
        // 10ms is often too short for some motors to spin up
        navigator.vibrate(20);
        break;
      case 'medium':
        navigator.vibrate(50);
        break;
      case 'heavy':
        navigator.vibrate(80);
        break;
      case 'success':
        // Distinct double-tap pattern
        navigator.vibrate([30, 40, 30]);
        break;
      case 'error':
        // Long jarring pattern
        navigator.vibrate([50, 100, 50, 100]);
        break;
      default:
        navigator.vibrate(20);
    }
  } catch (e) {
    // Fail silently to avoid interrupting the UI flow
    console.debug('Haptic error:', e);
  }
};