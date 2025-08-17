import React, { useEffect } from 'react';
import '../css/home.css';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

function Home() {
  const navigate = useNavigate();

  // 🎈 Start emoji rainfall when component loads
  useEffect(() => {
    const emojis = ['🎉', '🎈', '🎁', '✨', '🥳'];

    const rainInterval = setInterval(() => {
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];

      confetti({
        particleCount: 5,
        spread: 60,
        startVelocity: 20,
        origin: {
          x: Math.random(),
          y: -0.1, // fall from top
        },
        shapes: ['text'],
        gravity: 1,
        scalar: 1.5,
        ticks: 200,
        text: emoji,
      });
    }, 150); // small drops at interval

    return () => clearInterval(rainInterval); // cleanup
  }, []);

  // 🎆 Emoji Blast on image click
  const handleClick = () => {
    const emojis = ['🎉', '🎈', '🎁', '✨', '🥳'];

    emojis.forEach((emoji, index) => {
      setTimeout(() => {
        confetti({
          particleCount: 30,
          spread: 120,
          origin: { y: 0.5 },
          shapes: ['text'],
          scalar: 2,
          gravity: 0.8,
          text: emoji,
        });
      }, index * 100);
    });

    // Navigate after blast
    setTimeout(() => {
      navigate('/wish');
    }, 2000); // give 2 seconds for blast effect
  };

  return (
    <div className="content">
      <h1>🎉🎈🎁Heyyy I have a surprise for you! Click on the gift box🎉🎈🎁</h1>
      <img
        src="/gift.webp"
        height="300px"
        width="400px"
        alt="Gift Box"
        style={{ cursor: 'pointer' }}
        onClick={handleClick}
      />
    </div>
  );
}

export default Home;
