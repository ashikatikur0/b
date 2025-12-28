import { useState, useEffect } from 'react';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const messages = [
    {
      text: "Happy Birthday Rattri! 🎉",
      emoji: "🎂",
      delay: 0
    },
    {
      text: "Every page you read opens a new world, and every flower you admire reminds us of life's beauty...",
      emoji: "📚",
      delay: 3000
    },
    {
      text: "Just like your favorite books have countless stories, your life is filled with endless chapters of joy and wonder.",
      emoji: "🌸",
      delay: 6000
    },
    {
      text: "You bring color to the world around you, just like the flowers you love so dearly.",
      emoji: "🌺",
      delay: 9000
    },
    {
      text: "May this year bring you stories worth living, moments worth cherishing, and memories as beautiful as a garden in full bloom.",
      emoji: "💐",
      delay: 12000
    },
    {
      text: "Here's to another year of growth, learning, and becoming the best version of yourself.",
      emoji: "🌻",
      delay: 15000
    },
    {
      text: "Happy Birthday, dear Rattri! May your day be as wonderful as you are! 💝",
      emoji: "🎈",
      delay: 18000
    }
  ];

  useEffect(() => {
    const timers = messages.map((message, index) => {
      return setTimeout(() => {
        setCurrentStep(index + 1);
      }, message.delay);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <div className="birthday-container">
      <div className="flowers-bg"></div>
      
      <div className="content-wrapper">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message-card ${currentStep > index ? 'visible' : ''}`}
            style={{ transitionDelay: `${index * 0.2}s` }}
          >
            <div className="emoji">{message.emoji}</div>
            <p className="message-text">{message.text}</p>
          </div>
        ))}
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .birthday-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffd1dc 0%, #e6c3ff 50%, #c3e6ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          position: relative;
          overflow: hidden;
        }

        .flowers-bg {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(255, 182, 193, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(230, 195, 255, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(255, 218, 224, 0.2) 0%, transparent 60%);
          animation: float 20s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .content-wrapper {
          max-width: 800px;
          width: 100%;
          position: relative;
          z-index: 10;
        }

        .message-card {
          background: rgba(255, 255, 255, 0.95);
          padding: 40px;
          margin-bottom: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          opacity: 0;
          transform: translateY(30px) scale(0.95);
          transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.5);
        }

        .message-card.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .message-card:first-child {
          background: linear-gradient(135deg, #ff6b9d 0%, #c364f5 100%);
          padding: 60px 40px;
          text-align: center;
        }

        .message-card:first-child .message-text {
          color: white;
          font-size: 3rem;
          font-weight: bold;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .message-card:first-child .emoji {
          font-size: 5rem;
          margin-bottom: 20px;
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .emoji {
          font-size: 3rem;
          margin-bottom: 20px;
          display: block;
          text-align: center;
          animation: rotate 3s ease-in-out infinite;
        }

        @keyframes rotate {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-10deg);
          }
          75% {
            transform: rotate(10deg);
          }
        }

        .message-text {
          font-size: 1.5rem;
          line-height: 1.8;
          color: #444;
          text-align: center;
          font-family: 'Georgia', serif;
        }

        @media (max-width: 768px) {
          .message-card {
            padding: 30px 20px;
            margin-bottom: 20px;
          }

          .message-card:first-child {
            padding: 40px 20px;
          }

          .message-card:first-child .message-text {
            font-size: 2rem;
          }

          .message-text {
            font-size: 1.2rem;
          }

          .emoji {
            font-size: 2.5rem;
          }

          .message-card:first-child .emoji {
            font-size: 4rem;
          }
        }

        /* Sparkle effect */
        .message-card::before {
          content: '✨';
          position: absolute;
          top: 10px;
          right: 10px;
          font-size: 1.5rem;
          opacity: 0;
          animation: sparkle 2s ease-in-out infinite;
        }

        .message-card.visible::before {
          opacity: 1;
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0.5);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
