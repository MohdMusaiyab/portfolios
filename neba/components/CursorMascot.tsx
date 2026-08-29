"use client";

import { useEffect, useState } from "react";

export default function CursorMascot() {
  const [target, setTarget] = useState({ x: 0, y: 0 });
  const [current, setCurrent] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Track where the mouse actually is
    const handleMouseMove = (e: MouseEvent) => {
      setTarget({ x: e.clientX, y: e.clientY });
      setIsMoving(true);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isVisible]);

  useEffect(() => {
    let animationFrameId: number;
    let timeoutId: NodeJS.Timeout;

    // Linear interpolation to make it follow smoothly with a delay
    const followMouse = () => {
      setCurrent((prev) => {
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        
        // If the distance is very small, we consider it stopped
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
          setIsMoving(false);
          return prev;
        }

        // The factor (0.05) controls the delay. Lower = slower/more delayed.
        return {
          x: prev.x + dx * 0.05,
          y: prev.y + dy * 0.05,
        };
      });

      animationFrameId = requestAnimationFrame(followMouse);
    };

    followMouse();

    // Check if mouse hasn't moved recently to stop the walking animation
    const handleStop = () => setIsMoving(false);
    window.addEventListener("mousemove", () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleStop, 100); // 100ms without movement = stop
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, [target]);

  // Hide on small mobile screens since custom cursors are annoying on touch
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return null;
  }

  return (
    <div
      className={`fixed top-0 left-0 pointer-events-none z-50 text-2xl transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        transform: `translate3d(${current.x + 20}px, ${current.y + 20}px, 0)`,
      }}
    >
      {/* You can replace this emoji with an SVG or an <img> tag of a panda/cat */}
      <div
        className={`transition-transform duration-200 ${
          isMoving ? "animate-bounce" : ""
        }`}
        style={{
          // Flip the mascot if moving left
          transform: target.x < current.x ? "scaleX(-1)" : "scaleX(1)",
        }}
      >
        🐼
      </div>
    </div>
  );
}
