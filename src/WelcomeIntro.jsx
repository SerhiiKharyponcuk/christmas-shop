import React, { useEffect, useState } from 'react';
import door from './christmas-door.jpg';
import wreath from './wreath.png';
import storefront from './storefront.jpg';
import interior from './shop-interior.jpg';
import Snow from './Snow.jsx';
import './welcome.css';

export default function WelcomeIntro({ soundOn, soundBlocked, onSoundToggle, onFinish }) {
  const [loadedImages, setLoadedImages] = useState(0);
  const ready = loadedImages === 4;

  useEffect(() => {
    const timer = window.setTimeout(onFinish, 15000);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  function imageLoaded() {
    setLoadedImages((count) => count + 1);
  }

  function finishAnimation(event) {
    if (event.target === event.currentTarget) {
      onFinish();
    }
  }

  return (
    <section
      className={`welcome-intro${ready ? ' is-ready' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Різдвяна заставка"
      onAnimationEnd={finishAnimation}
    >
      <Snow />
      <div className="welcome-storefront">
        <img className="welcome-store-photo" src={storefront} alt="" onLoad={imageLoaded} onError={onFinish} />
        <p className="welcome-sign">
          Магазин <span>новорічних товарів</span>
        </p>
        <div className="welcome-doorway">
          <div className="welcome-portal">
            <img src={interior} alt="" onLoad={imageLoaded} onError={onFinish} />
            <p className="welcome-message">
              Вітаємо в <strong>Christmas Shop!</strong>
            </p>
          </div>
          <div className="welcome-door" aria-hidden="true">
            <div className="welcome-door-back" />
            <div className="welcome-door-edge" />
            <div className="welcome-door-front">
              <img className="welcome-door-photo" src={door} alt="" onLoad={imageLoaded} onError={onFinish} />
              <img className="welcome-wreath" src={wreath} alt="" onLoad={imageLoaded} onError={onFinish} />
            </div>
          </div>
        </div>
      </div>
      <div className="welcome-actions">
        <button
          className={soundBlocked ? 'welcome-sound-prompt' : ''}
          type="button"
          onClick={onSoundToggle}
          disabled={!ready}
        >
          {soundOn ? 'Вимкнути звук' : 'Почати зі звуком'}
        </button>
        <button type="button" onClick={onFinish}>Пропустити</button>
      </div>
    </section>
  );
}
