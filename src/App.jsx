import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './Home.jsx';
import Products from './Products.jsx';
import ProductDetails from './ProductDetails.jsx';
import Cart from './Cart.jsx';
import { products } from './products.js';
import WelcomeIntro from './WelcomeIntro.jsx';
import introSound from './welcome.mp3';
import jingleBells from './jingle-bells.mp3';
import deckTheHalls from './deck-the-halls.mp3';
import weWishYou from './we-wish-you.mp3';
import shchedryk from './shchedryk.mp3';
import silentNight from './silent-night.mp3';
import christmasTree from './o-christmas-tree.mp3';
import joyToTheWorld from './joy-to-the-world.mp3';
import firstNoel from './the-first-noel.mp3';
import harkTheHerald from './hark-the-herald.mp3';
import angelsOnHigh from './angels-on-high.mp3';
import goodKingWenceslas from './good-king-wenceslas.mp3';
import comeAllYeFaithful from './o-come-all-ye-faithful.mp3';

const songs = [
  { title: 'Jingle Bells', file: jingleBells },
  { title: 'Щедрик', file: shchedryk },
  { title: 'Deck the Halls', file: deckTheHalls },
  { title: 'Тиха ніч', file: silentNight },
  { title: 'We Wish You a Merry Christmas', file: weWishYou },
  { title: 'О ялинко', file: christmasTree },
  { title: 'Joy to the World', file: joyToTheWorld },
  { title: 'The First Noel', file: firstNoel },
  { title: 'Hark! The Herald Angels Sing', file: harkTheHerald },
  { title: 'Angels We Have Heard on High', file: angelsOnHigh },
  { title: 'Good King Wenceslas', file: goodKingWenceslas },
  { title: 'O Come, All Ye Faithful', file: comeAllYeFaithful },
];

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('christmas-cart'));
    return Object.fromEntries(products.flatMap(({ id }) => {
      const quantity = saved?.[id];
      return Number.isSafeInteger(quantity) && quantity > 0 ? [[id, quantity]] : [];
    }));
  } catch {
    return {};
  }
}

export default function App() {
  const { pathname } = useLocation();
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [intro, setIntro] = useState(() => (
    pathname === '/' && !reducedMotion ? { id: 0, started: false, soundOn: false } : null
  ));
  const [songIndex, setSongIndex] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [cart, setCart] = useState(readCart);
  const audio = useRef(null);
  const audioMode = useRef('');
  const introId = useRef(0);
  const playAfterIntro = useRef(false);
  const showIntro = Boolean(intro) && pathname === '/';
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

  useEffect(() => {
    try {
      localStorage.setItem('christmas-cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  function changeQuantity(id, change) {
    setCart((current) => {
      const next = { ...current };
      const quantity = (next[id] ?? 0) + change;

      if (quantity > 0) {
        next[id] = quantity;
      } else {
        delete next[id];
      }

      return next;
    });
  }

  function addProduct(id) {
    changeQuantity(id, 1);
  }

  const setAudioSource = useCallback((file, mode) => {
    const player = audio.current;
    audioMode.current = mode;
    if (player.getAttribute('src') !== file) {
      player.src = file;
    }
    return player;
  }, []);

  const playSong = useCallback((index) => {
    setSongIndex(index);
    const player = setAudioSource(songs[index].file, 'music');
    player.play().catch(() => {
      if (audioMode.current === 'music') {
        setMusicPlaying(false);
      }
    });
  }, [setAudioSource]);

  const finishIntro = useCallback(() => {
    introId.current += 1;
    audio.current?.pause();
    setIntro(null);
    if (playAfterIntro.current) {
      playSong(songIndex);
    }
  }, [playSong, songIndex]);

  const replayWithSound = useCallback(async () => {
    const player = setAudioSource(introSound, 'intro');
    const id = ++introId.current;
    playAfterIntro.current = true;
    player.currentTime = 0;
    const soundOn = await player.play().then(() => true, () => false);

    if (id === introId.current) {
      playAfterIntro.current = soundOn;
      setIntro({ id, started: true, soundOn });
    }
  }, [setAudioSource]);

  function startWithoutSound() {
    introId.current += 1;
    audio.current.pause();
    playAfterIntro.current = false;
    setIntro({ ...intro, started: true, soundOn: false });
  }

  useEffect(() => {
    if (pathname !== '/' && intro) {
      finishIntro();
    }
  }, [pathname, intro, finishIntro]);

  function toggleIntroSound() {
    if (intro.soundOn) {
      playAfterIntro.current = false;
      audio.current.pause();
      setIntro({ ...intro, soundOn: false });
    } else {
      replayWithSound();
    }
  }

  function toggleMusic() {
    if (musicPlaying) {
      audio.current.pause();
    } else {
      playSong(songIndex);
    }
  }

  function nextSong() {
    const index = (songIndex + 1) % songs.length;
    if (musicPlaying) {
      playSong(index);
    } else {
      setSongIndex(index);
    }
  }

  function finishSong() {
    if (audioMode.current === 'music') {
      playSong((songIndex + 1) % songs.length);
    }
  }

  const music = { title: songs[songIndex].title, playing: musicPlaying, onToggle: toggleMusic, onNext: nextSong };

  return (
    <>
      <div className="shop-content" inert={showIntro}>
        <Routes>
          <Route element={<Layout music={music} cartCount={cartCount} />}>
            <Route index element={<Home onAdd={addProduct} />} />
            <Route path="products" element={<Products onAdd={addProduct} />} />
            <Route path="products/:id" element={<ProductDetails onAdd={addProduct} />} />
            <Route path="cart" element={<Cart cart={cart} onChangeQuantity={changeQuantity} />} />
          </Route>
        </Routes>
      </div>
      <audio
        ref={audio}
        preload="auto"
        onPlaying={() => setMusicPlaying(audioMode.current === 'music')}
        onPause={() => setMusicPlaying(false)}
        onEnded={finishSong}
      />
      {showIntro && (
        <WelcomeIntro
          key={intro.id}
          started={intro.started}
          soundOn={intro.soundOn}
          onSoundToggle={toggleIntroSound}
          onSilentStart={startWithoutSound}
          onFinish={finishIntro}
        />
      )}
    </>
  );
}
