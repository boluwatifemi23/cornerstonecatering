import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingHero = () => {
  const navigate = useNavigate();

  const enterRestaurant = () => {
    navigate('/app/home');
  };

  return (
    <div style={{
      textAlign: 'center',
      zIndex: 10,
      color: 'white',
      maxWidth: '600px',
      padding: '20px',
      position: 'relative'
    }}>
      <div style={{
        width: '120px',
        height: '120px',
        margin: '0 auto 30px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '48px',
        fontWeight: 'bold',
        color: 'white',
        boxShadow: '0 20px 40px rgba(255, 107, 53, 0.3)',
        animation: 'logoGlow 3s ease-in-out infinite'
      }}>
        CCS
      </div>

      <h1 style={{
        fontSize: '4rem',
        fontWeight: '700',
        marginBottom: '20px',
        background: 'linear-gradient(135deg, #ff6b35, #ffa500, #ff4757)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'slideUp 1s ease-out',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
      }}>
        CornerStone <span style={{ color: '#ffa500' }}>Catering</span> Services
      </h1>

      <p style={{
        fontSize: '1.5rem',
        fontWeight: '400',
        marginBottom: '15px',
        color: '#ffa500',
        letterSpacing: '2px',
        animation: 'slideUp 1s ease-out 0.3s both',
        textShadow: '1px 1px 2px rgba(0,0,0,0.7)'
      }}>
        God Is Our CornerStone
      </p>

      <p style={{
        fontSize: '1.2rem',
        fontWeight: '300',
        marginBottom: '40px',
        color: '#e0e0e0',
        lineHeight: '1.6',
        animation: 'slideUp 1s ease-out 0.6s both',
        textShadow: '1px 1px 2px rgba(0,0,0,0.7)'
      }}>
        Experience the rich tastes of Africa, crafted with love and delivered to your doorstep
      </p>

      {/* <div>
      <h1>Welcome to Our Catering Service</h1>
      <button onClick={() => navigate("/app/home")}>
        Browse Menu
      </button>
      <button onClick={() => navigate("/auth/login")} style={{ marginLeft: "1rem" }}>
        Sign In
      </button>
    </div> */}

      <button
        onClick={enterRestaurant}
        style={{
          background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
          border: 'none',
          padding: '18px 40px',
          fontSize: '1.3rem',
          fontWeight: '600',
          color: 'white',
          borderRadius: '50px',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '15px',
          transition: 'all 0.3s ease',
          boxShadow: '0 15px 30px rgba(255, 107, 53, 0.4)',
          animation: 'slideUp 1s ease-out 0.9s both'
        }}
        onMouseEnter={(e) => {
          // using currentTarget is safer (targets the button)
          e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 107, 53, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 15px 30px rgba(255, 107, 53, 0.4)';
        }}
      >
        <span>Enter Restaurant</span>
        <span style={{ fontSize: '1.5rem' }}>→</span>
      </button>

      <style>{`
        @keyframes logoGlow {
          0%, 100% {
            box-shadow: 0 20px 40px rgba(255, 107, 53, 0.3);
          }
          50% {
            box-shadow: 0 20px 40px rgba(255, 107, 53, 0.6);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LandingHero;
