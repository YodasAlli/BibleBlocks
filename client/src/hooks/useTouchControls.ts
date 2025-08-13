import { useCallback, useRef } from 'react';

export const useTouchControls = () => {
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now()
    };
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const touchEnd = e.changedTouches[0];
    const touchStart = touchStartRef.current;
    
    if (!touchStart) return;

    const deltaX = touchEnd.clientX - touchStart.x;
    const deltaY = touchEnd.clientY - touchStart.y;
    const deltaTime = Date.now() - touchStart.time;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Tap detection (short time, small distance)
    if (deltaTime < 200 && distance < 30) {
      const now = Date.now();
      if (now - lastTapRef.current < 300) {
        // Double tap - rotate
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      } else {
        // Single tap - rotate
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      }
      lastTapRef.current = now;
      return;
    }

    // Swipe detection
    if (distance > 50) {
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        if (deltaX > 0) {
          // Swipe right
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
        } else {
          // Swipe left
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
        }
      } else {
        // Vertical swipe
        if (deltaY > 0) {
          // Swipe down - hard drop
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
        }
      }
    }

    touchStartRef.current = null;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault(); // Prevent scrolling
  }, []);

  return {
    touchHandlers: {
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onTouchMove: handleTouchMove
    }
  };
};
