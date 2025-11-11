import React from 'react';
import './landing.css';

const AnimatedBackground = () => {
  const lightRays = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: Math.random() * 3,
    duration: Math.random() * 4 + 6,
    angle: Math.random() * 360,
    intensity: Math.random() * 0.4 + 0.1,
  }));

  const steamElements = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    delay: Math.random() * 4,
    duration: Math.random() * 6 + 8,
    left: Math.random() * 100,
    scale: Math.random() * 0.5 + 0.5,
  }));

  const ambientParticles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: Math.random() * 8 + 12,
    left: Math.random() * 100,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="animated-background" aria-hidden>
      <div className="background-overlay" />
      <div className="light-rays-container">
        {lightRays.map((ray) => (
          <div
            key={ray.id}
            className="light-ray"
            style={{
              ['--delay']: `${ray.delay}s`,
              ['--duration']: `${ray.duration}s`,
              ['--angle']: `${ray.angle}deg`,
              ['--intensity']: ray.intensity,
            }}
          />
        ))}
      </div>

      <div className="steam-container">
        {steamElements.map((steam) => (
          <div
            key={steam.id}
            className="steam-element"
            style={{
              ['--delay']: `${steam.delay}s`,
              ['--duration']: `${steam.duration}s`,
              ['--left']: `${steam.left}%`,
              ['--scale']: steam.scale,
            }}
          />
        ))}
      </div>

      <div className="ambient-particles-container">
        {ambientParticles.map((particle) => (
          <div
            key={particle.id}
            className="ambient-particle"
            style={{
              ['--delay']: `${particle.delay}s`,
              ['--duration']: `${particle.duration}s`,
              ['--left']: `${particle.left}%`,
              ['--size']: `${particle.size}px`,
              ['--opacity']: particle.opacity,
            }}
          />
        ))}
      </div>

      <div className="glow-effects">
        <div className="glow-circle glow-1" />
        <div className="glow-circle glow-2" />
        <div className="glow-circle glow-3" />
      </div>

      <div className="gradient-animation" />
    </div>
  );
};

export default AnimatedBackground;
