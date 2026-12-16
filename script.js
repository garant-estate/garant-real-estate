(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Открыть меню');
      });
    });
  }

  const video = document.querySelector('#header-video');
  const videoToggle = document.querySelector('#video-toggle');
  const timeLabel = document.querySelector('#video-time');
  const progress = document.querySelector('#video-progress-fill');
  const formatTime = (seconds) => {
    const whole = Math.max(0, Math.floor(seconds || 0));
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  };
  if (video && videoToggle) {
    const setPausedState = (paused) => {
      videoToggle.classList.toggle('is-paused', paused);
      videoToggle.setAttribute('aria-pressed', String(paused));
      videoToggle.setAttribute('aria-label', paused ? 'Воспроизвести видео' : 'Приостановить видео');
    };
    videoToggle.addEventListener('click', async () => {
      if (video.paused) {
        try { await video.play(); setPausedState(false); }
        catch (_) { setPausedState(true); }
      } else {
        video.pause();
        setPausedState(true);
      }
    });
    video.addEventListener('play', () => setPausedState(false));
    video.addEventListener('pause', () => setPausedState(true));
    video.addEventListener('timeupdate', () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 15;
      if (timeLabel) timeLabel.textContent = `${formatTime(video.currentTime)} / ${formatTime(duration)}`;
      if (progress) progress.style.width = `${duration ? (video.currentTime / duration) * 100 : 0}%`;
    });
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      setPausedState(true);
    }
  }

  const siteMusic = document.querySelector('#site-music');
  const musicToggle = document.querySelector('#music-toggle');
  if (siteMusic && musicToggle) {
    siteMusic.volume = 0.22;
    const musicLabel = musicToggle.querySelector('.music-toggle__label');
    const setMusicState = (isPlaying) => {
      musicToggle.classList.toggle('is-playing', isPlaying);
      musicToggle.setAttribute('aria-pressed', String(isPlaying));
      musicToggle.setAttribute('aria-label', isPlaying ? 'Выключить фоновую музыку' : 'Включить фоновую музыку');
      musicToggle.title = isPlaying ? 'Выключить фоновую музыку' : 'Включить фоновую музыку';
      if (musicLabel) musicLabel.textContent = isPlaying ? 'Музыка: вкл.' : 'Музыка';
    };

    musicToggle.addEventListener('click', async () => {
      if (siteMusic.paused) {
        try {
          await siteMusic.play();
          setMusicState(true);
        } catch (_) {
          setMusicState(false);
        }
      } else {
        siteMusic.pause();
        setMusicState(false);
      }
    });
    siteMusic.addEventListener('play', () => setMusicState(true));
    siteMusic.addEventListener('pause', () => setMusicState(false));
    siteMusic.addEventListener('ended', () => setMusicState(false));
  }

})();
