import React, { useEffect, useState } from 'react';
import door from './christmas-door.jpg';
import wreath from './wreath.png';
import storefront from './storefront.jpg';
import interior from './shop-interior.jpg';
import trail from './snowy-trail.jpg';
import approach from './shop-approach.jpg';
import branches from './snowy-branches.png';
import Snow from './Snow.jsx';
import './welcome.css';

export default function WelcomeIntro({ started, soundOn, onSoundToggle, onSilentStart, onFinish }) {
  const [loadedImages, setLoadedImages] = useState(0);
  const ready = loadedImages === 7;

  useEffect(() => {
    if (!started) return undefined;
    const timer = window.setTimeout(onFinish, 17000);
    return () => window.clearTimeout(timer);
  }, [started, onFinish]);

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
      className={`welcome-intro${ready && started ? ' is-ready' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Різдвяна заставка"
      onAnimationEnd={finishAnimation}
    >
      <Snow />
      <div className="welcome-camera">
        <img className="welcome-trail" src={trail} alt="" onLoad={imageLoaded} onError={onFinish} />
        <div className="welcome-angle" aria-hidden="true">
          <img src={approach} alt="" onLoad={imageLoaded} onError={onFinish} />
          <p className="welcome-sign welcome-sign-angle">Магазин <span>новорічних товарів</span></p>
        </div>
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
        <img className="welcome-branches" src={branches} alt="" onLoad={imageLoaded} onError={onFinish} />
      </div>
      {started ? (
        <div className="welcome-actions">
          <button type="button" onClick={onSoundToggle} disabled={!ready}>
            {soundOn ? 'Вимкнути звук' : 'Увімкнути звук'}
          </button>
          <button type="button" onClick={onFinish}>Пропустити</button>
        </div>
      ) : (
        <div className="welcome-choice">
          <p>Увімкнути звук?</p>
          <div className="welcome-actions">
            <button type="button" className="welcome-sound-prompt" onClick={onSoundToggle} disabled={!ready}>
              Зі звуком
            </button>
            <button type="button" onClick={onSilentStart} disabled={!ready}>Без звуку</button>
          </div>
          <button type="button" className="welcome-skip" onClick={onFinish}>Пропустити заставку</button>
        </div>
      )}
    </section>
  );
}
