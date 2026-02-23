import { useState, useEffect } from 'react';
import Profile from '../assets/prof.jpeg';

function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "Hello! I'm Alex";
  
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 100); 

    return () => clearInterval(typingInterval);
  }, []);

  const scrollToWork = () => {
    const workSection = document.querySelector('.work-section');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="hero">
      <div className="hero-content">
        <div className="hero-left">
          <div className="profile-image">
            <img src={Profile} alt="Alex Joo" />
          </div>
          <div className="hero-text">
            <h1>
              {displayedText}
              {!isTypingComplete && <span className="cursor-blink">|</span>}
            </h1>
          </div>
        </div>
        <div className="hero-right">
          <div className="location-card">
            <h2>Currently @ Loft Orbital</h2>
            <p>Hungry for adventure</p>
            <div className="hero-buttons">
              <button
                className="btn-primary"
                onClick={() => (window.location.href = 'mailto:alexandras.joo@gmail.com')}
              >
                Contact Me
              </button>
              <button className="btn-secondary" onClick={scrollToWork}>
                See my work
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
