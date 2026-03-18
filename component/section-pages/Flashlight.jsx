// components/Flashlight.js
import { useState, useEffect } from 'react';

const Flashlight = ({ size = 150, intensity = 0.5, color = 'rgba(255, 255, 255, 0.7)' }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Add mouse move event listener
    window.addEventListener('mousemove', handleMouseMove);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: `${position.y - size / 2}px`,
        left: `${position.x - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: color,
        pointerEvents: 'none',
        boxShadow: `0 0 ${size / 4}px rgba(0, 0, 0, ${intensity})`,
        transform: 'scale(1.2)',
        zIndex: 9999,
        transition: 'top 0.1s, left 0.1s', // Smooth transition
      }}
    />
  );
};

export default Flashlight;
