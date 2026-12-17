const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  menuButton.querySelector('span').textContent = '+';
}
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(opening));
  navigation.classList.toggle('is-open', opening);
  menuButton.querySelector('span').textContent = opening ? '−' : '+';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.matchMedia('(max-width: 700px)').addEventListener('change', closeMenu);

const dialog = document.querySelector('#media-dialog');
const content = document.querySelector('#media-content');
const title = document.querySelector('#dialog-title');
const fallback = document.querySelector('#media-fallback');
let mediaTrigger = null;
function openMedia(trigger) {
  mediaTrigger = trigger;
  content.replaceChildren();
  fallback.replaceChildren();
  dialog.classList.toggle('spotify-media', Boolean(trigger.dataset.spotify));
  if (trigger.dataset.spotify) {
    title.textContent = trigger.dataset.title;
    const player = document.createElement('iframe');
    player.src = `https://open.spotify.com/embed/track/${trigger.dataset.spotify}?theme=0`;
    player.title = trigger.dataset.title;
    player.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    player.allowFullscreen = true;
    content.append(player);
    const link = document.createElement('a');
    link.href = 'https://open.spotify.com/track/5i1XTne2UG1C5Qf5QTag8R?si=3e5751f7500e4164';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Listen on Spotify';
    fallback.append('If the player is unavailable, ', link, '.');
  } else if (trigger.dataset.video) {
    title.textContent = trigger.dataset.title;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${trigger.dataset.video}?autoplay=1&rel=0`;
    iframe.title = trigger.dataset.title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    content.append(iframe);
    const link = document.createElement('a');
    link.href = `https://www.youtube.com/watch?v=${trigger.dataset.video}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Watch on YouTube';
    fallback.append('If the player is unavailable, ', link, '.');
  } else {
    title.textContent = trigger.dataset.caption;
    const photo = document.createElement('img');
    photo.src = trigger.dataset.photo;
    photo.alt = trigger.dataset.caption;
    content.append(photo);
  }
  dialog.showModal();
  document.body.classList.add('modal-open');
}
document.querySelectorAll('[data-video], [data-spotify], [data-photo]').forEach(trigger => {
  trigger.addEventListener('click', () => openMedia(trigger));
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
}});
dialog.addEventListener('close', () => {
  content.replaceChildren();
  document.body.classList.remove('modal-open');
  mediaTrigger?.focus();
});

const playerButton = document.querySelector('#spotify-toggle');
const playerPanel = document.querySelector('#spotify-player');
playerButton.addEventListener('click', () => {
  const opening = playerPanel.hidden;
  playerPanel.hidden = !opening;
  playerButton.setAttribute('aria-expanded', String(opening));
  playerButton.textContent = opening ? 'Hide player' : 'Play here';
  if (opening && !document.querySelector('#spotify-mount iframe')) {
    const player = document.createElement('iframe');
    player.src = 'https://open.spotify.com/embed/artist/0wmBODiIk0H3S6XEgerURt?theme=0';
    player.title = 'Listen to Enemi on Spotify';
    player.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    player.allowFullscreen = true;
    player.loading = 'lazy';
    document.querySelector('#spotify-mount').append(player);
  }
  if (!opening) document.querySelector('#spotify-mount').replaceChildren();
});
document.querySelector('#copyright-year').textContent = String(new Date().getFullYear());

// Load the stream only after the visitor chooses a performance.
let hlsLibrary;
function loadHlsLibrary() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (!hlsLibrary) {
    hlsLibrary = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.7.5/dist/hls.min.js';
      script.onload = () => window.Hls ? resolve(window.Hls) : reject(new Error('Player unavailable'));
      script.onerror = () => { script.remove(); hlsLibrary = null; reject(new Error('Player unavailable')); };
      document.head.append(script);
    });
  }
  return hlsLibrary;
}
document.querySelectorAll('.video-frame').forEach(frame => {
  const video = frame.querySelector('video');
  const button = frame.querySelector('.video-start');
  let player;
  let initialized = false;
  let errorMessage;
  const showError = () => {
    button.hidden = false;
    button.disabled = false;
    button.textContent = 'Try again';
    if (!errorMessage) {
      errorMessage = document.createElement('p');
      errorMessage.className = 'video-error';
      errorMessage.setAttribute('role', 'status');
      errorMessage.textContent = 'The video could not load. Check your connection and try again.';
      frame.parentElement.append(errorMessage);
    }
  };
  const play = () => {
    button.hidden = true;
    button.disabled = false;
    errorMessage?.remove();
    errorMessage = null;
    video.play().catch(() => {});
  };
  button.addEventListener('click', async () => {
    button.disabled = true;
    button.textContent = 'Loading…';
    if (initialized && !video.error) { play(); return; }
    player?.destroy();
    player = null;
    initialized = false;
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = video.dataset.hls;
      initialized = true;
      video.addEventListener('loadedmetadata', play, { once: true });
      video.addEventListener('error', showError, { once: true });
      video.load();
      return;
    }
    try {
      const Hls = await loadHlsLibrary();
      if (!Hls.isSupported()) throw new Error('Streaming unsupported');
      player = new Hls({ maxBufferLength: 20, maxMaxBufferLength: 40 });
      player.on(Hls.Events.MEDIA_ATTACHED, () => player.loadSource(video.dataset.hls));
      player.on(Hls.Events.MANIFEST_PARSED, () => { initialized = true; play(); });
      player.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) { initialized = false; player?.destroy(); player = null; showError(); }
      });
      player.attachMedia(video);
    } catch { showError(); }
  });
  video.addEventListener('play', () => {
    document.querySelectorAll('.live-video video').forEach(other => {
      if (other !== video) other.pause();
    });
  });
});
