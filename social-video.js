(() => {
  'use strict';

  const stage = document.querySelector('.social-video-player');
  const cover = document.getElementById('social-video-cover');
  const video = document.getElementById('social-local-video');
  const soundButton = document.getElementById('social-video-sound');
  const playbackStart = 2;

  let startTimer;
  let observer;
  let playbackRequested = false;

  function setCover(visible) {
    const wasFocused = document.activeElement === cover;
    cover.hidden = !visible;
    video.inert = visible;
    if (!visible && wasFocused) video.focus({ preventScroll: true });
  }

  function requestPlayback() {
    playbackRequested = true;
    observer?.disconnect();
    window.clearTimeout(startTimer);
    if (video.ended || video.currentTime < playbackStart) video.currentTime = playbackStart;
    video.play().catch(() => setCover(true));
  }

  function updateSoundLabel() {
    soundButton.textContent = video.muted || video.volume === 0 ? '소리 켜기' : '음소거';
  }

  setCover(true);
  cover.addEventListener('click', requestPlayback);
  video.addEventListener('playing', () => setCover(false));
  video.addEventListener('ended', () => setCover(true));
  video.addEventListener('pause', () => {
    if (video.currentTime < 1) setCover(true);
  });
  video.addEventListener('seeked', () => {
    if (video.paused) setCover(video.currentTime < 1);
  });
  video.addEventListener('volumechange', updateSoundLabel);
  soundButton.addEventListener('click', () => {
    if (video.volume === 0) {
      video.volume = 1;
      video.muted = false;
    } else {
      video.muted = !video.muted;
    }
  });
  soundButton.hidden = false;
  updateSoundLabel();

  function schedulePlayback() {
    startTimer = window.setTimeout(requestPlayback, 3000);
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(startTimer);
      if (!playbackRequested && entry.intersectionRatio >= .5) schedulePlayback();
    }, { threshold: .5 });
    observer.observe(stage);
  } else {
    schedulePlayback();
  }
})();
