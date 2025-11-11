// import React from 'react';

// const FloatingFood = () => {
//   // African food emojis and spice elements
//   const foodElements = [
//     { emoji: '🍖', delay: 0, duration: 8 },
//     { emoji: '🌶️', delay: 1, duration: 6 },
//     { emoji: '🥘', delay: 2, duration: 10 },
//     { emoji: '🍛', delay: 0.5, duration: 7 },
//     { emoji: '🧄', delay: 1.5, duration: 9 },
//     { emoji: '🫓', delay: 3, duration: 8 },
//     { emoji: '🥥', delay: 2.5, duration: 6 },
//     { emoji: '🌽', delay: 1.8, duration: 11 },
//   ];

//   const spiceParticles = Array.from({ length: 12 }, (_, i) => ({
//     id: i,
//     size: Math.random() * 4 + 2, // 2-6px
//     delay: Math.random() * 4,
//     duration: Math.random() * 6 + 8, // 8-14 seconds
//     left: Math.random() * 100,
//     opacity: Math.random() * 0.6 + 0.3, // 0.3-0.9
//   }));

//   return (
//     <div className="floating-food-container">
//       {/* Floating Food Elements */}
//       {foodElements.map((food, index) => (
//         <div
//           key={index}
//           className="floating-food-item"
//           style={{
//             '--delay': `${food.delay}s`,
//             '--duration': `${food.duration}s`,
//             '--start-x': `${Math.random() * 80 + 10}%`,
//             '--end-x': `${Math.random() * 80 + 10}%`,
//           }}
//         >
//           {food.emoji}
//         </div>
//       ))}

//       {/* Spice Particles */}
//       {spiceParticles.map((particle) => (
//         <div
//           key={particle.id}
//           className="spice-particle"
//           style={{
//             '--delay': `${particle.delay}s`,
//             '--duration': `${particle.duration}s`,
//             '--size': `${particle.size}px`,
//             '--left': `${particle.left}%`,
//             '--opacity': particle.opacity,
//           }}
//         />
//       ))}

//       {/* Floating Spice Names */}
//       <div className="spice-names">
//         <span className="spice-name" style={{ '--delay': '0s' }}>Berbere</span>
//         <span className="spice-name" style={{ '--delay': '2s' }}>Harissa</span>
//         <span className="spice-name" style={{ '--delay': '4s' }}>Suya</span>
//         <span className="spice-name" style={{ '--delay': '1s' }}>Ras el Hanout</span>
//         <span className="spice-name" style={{ '--delay': '3s' }}>Baharat</span>
//       </div>
//     </div>
//   );
// };

// export default FloatingFood;

import React from 'react';
import './landing.css'; // create a shared CSS file (below I give the CSS)

const FloatingFood = () => {
  const foodElements = [
    { emoji: '🍖', delay: 0, duration: 8 },
    { emoji: '🌶️', delay: 1, duration: 6 },
    { emoji: '🥘', delay: 2, duration: 10 },
    { emoji: '🍛', delay: 0.5, duration: 7 },
    { emoji: '🧄', delay: 1.5, duration: 9 },
    { emoji: '🫓', delay: 3, duration: 8 },
    { emoji: '🥥', delay: 2.5, duration: 6 },
    { emoji: '🌽', delay: 1.8, duration: 11 },
  ];

  const spiceParticles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 4,
    duration: Math.random() * 6 + 8,
    left: Math.random() * 100,
    opacity: Math.random() * 0.6 + 0.3,
  }));

  return (
    <div className="floating-food-container" aria-hidden>
      {foodElements.map((food, index) => (
        <div
          key={index}
          className="floating-food-item"
          style={{
            ['--delay']: `${food.delay}s`,
            ['--duration']: `${food.duration}s`,
            ['--start-x']: `${Math.random() * 80 + 10}%`,
            ['--end-x']: `${Math.random() * 80 + 10}%`,
          }}
        >
          {food.emoji}
        </div>
      ))}

      {spiceParticles.map((particle) => (
        <div
          key={particle.id}
          className="spice-particle"
          style={{
            ['--delay']: `${particle.delay}s`,
            ['--duration']: `${particle.duration}s`,
            ['--size']: `${particle.size}px`,
            ['--left']: `${particle.left}%`,
            ['--opacity']: particle.opacity,
          }}
        />
      ))}

      <div className="spice-names">
        <span className="spice-name" style={{ ['--delay']: '0s' }}>EfoRiro</span>
        <span className="spice-name" style={{ ['--delay']: '2s' }}>Zobodrink</span>
        <span className="spice-name" style={{ ['--delay']: '4s' }}>Suya</span>
        <span className="spice-name" style={{ ['--delay']: '1s' }}>Dodo</span>
        <span className="spice-name" style={{ ['--delay']: '3s' }}>JollofRice</span>
      </div>
    </div>
  );
};

export default FloatingFood;
