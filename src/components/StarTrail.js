import '../styles/starTrail.css';
import React, { useEffect, useRef, useState } from 'react';

const PARTICLE_INTERVAL = 40;
const PARTICLE_LIFETIME = 1500;
const MAX_PARTICLES = 24;

export default function StarTrail() {
  const [stars, setStars] = useState([]);
  const lastParticleTimeRef = useRef(0);
  const nextParticleIdRef = useRef(0);
  const timersRef = useRef(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    const handleMouseMove = (event) => {
      const now = performance.now();
      if (now - lastParticleTimeRef.current < PARTICLE_INTERVAL) return;
      lastParticleTimeRef.current = now;

      const id = nextParticleIdRef.current++;
      const offset = 20;
      const star = {
        id,
        x: event.clientX + (Math.random() - 0.5) * offset,
        y: event.clientY + (Math.random() - 0.5) * offset,
        size: Math.random() * 7 + 1,
      };

      setStars((previousStars) => [...previousStars, star].slice(-MAX_PARTICLES));

      const timer = window.setTimeout(() => {
        timers.delete(id);
        setStars((previousStars) => previousStars.filter((particle) => particle.id !== id));
      }, PARTICLE_LIFETIME);
      timers.set(id, timer);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <div>
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}px`,
            top: `${star.y}px`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            transform: `translate(-50%, -50%) scale(${star.size / 30})`,
          }}
        />
      ))}
    </div>
  );
}
