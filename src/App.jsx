import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './Home.jsx';
import Products from './Products.jsx';
import WelcomeIntro from './WelcomeIntro.jsx';
import introSound from './welcome.mp3';
import jingleBells from './jingle-bells.mp3';
import deckTheHalls from './deck-the-halls.mp3';
import weWishYou from './we-wish-you.mp3';

const songs = [
  { title: 'Jingle Bells', file: jingleBells },
  { title: 'Deck the Halls', file: deckTheHalls },
  { title: 'We Wish You a Merry Christmas', file: weWishYou },
];

export default function App() {
  const { pathname } = useLocation();
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [intro, setIntro] = useState(() => (
    pathname === '/' && !reducedMotion ? { id: 0, soundOn: false } : null
  ));
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [songIndex, setSongIndex] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audio = useRef(null);
  const audioMode = useRef('');
  const introId = useRef(0);
  const started = useRef(false);
  const playAfterIntro = useRef(true);
  const showIntro = Boolean(intro) && pathname === '/';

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
      setSoundBlocked(!soundOn);
      setIntro((current) => soundOn || !current ? { id, soundOn } : current);
    }
  }, [setAudioSource]);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (pathname === '/' && !reducedMotion) {
      replayWithSound();
    } else {
      playSong(0);
    }
  }, [pathname, playSong, reducedMotion, replayWithSound]);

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
          <Route element={<Layout music={music} />}>
            <Route index element={<Home onReplay={reducedMotion ? undefined : replayWithSound} />} />
            <Route path="products" element={<Products />} />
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
          soundOn={intro.soundOn}
          soundBlocked={soundBlocked}
          onSoundToggle={toggleIntroSound}
          onFinish={finishIntro}
        />
      )}
    </>
  );
}
