// Crystal Prompter — app.js
// Product Assistant: knowledge-base powered (no AI), with TTS + gender voice + language detection

import { findAnswer, detectLanguage, PRODUCT } from './knowledge-base.js';

// ── State ─────────────────────────────────────────────────────────────────────
const S = {
  lang:         'en',
  gender:       'male',
  category:     'about',
  loading:      false,
  recording:    false,
  kbMode:       false,
  lastTap:      0,
};

// ── DOM refs ──────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);

const avatarImg       = $('avatarImg');
const avatarVideo     = $('avatarVideo');
const avatarVideoSource = $('avatarVideoSource');
const avatarStage     = $('avatarStage');
const avStatus        = $('avStatus');
const chatMessages    = $('chatMessages');
const chatInput       = $('chatInput');
const btnSend         = $('btnSend');
const btnMic          = $('btnMic');
const micIcon         = $('micIcon');
const btnLangToggle   = $('btnLangToggle');
const langLabel       = $('langLabel');
const langPicker      = $('langPicker');
const btnSettings     = $('btnSettings');
const settingsOverlay = $('settingsOverlay');
const btnCloseSettings= $('btnCloseSettings');
const customColor     = $('customColor');
const headerDate      = $('headerDate');
const headerTime      = $('headerTime');
const inputBar        = document.querySelector('.input-bar');

// ── Date & Time ───────────────────────────────────────────────────────────────
function updateClock() {
  const now  = new Date();
  const dOpt = { weekday: 'short', month: 'short', day: 'numeric' };
  const tOpt = { hour: 'numeric', minute: '2-digit', hour12: true };
  headerDate.textContent = now.toLocaleDateString('en-US', dOpt);
  headerTime.textContent = now.toLocaleTimeString('en-US', tOpt);
}
updateClock();
setInterval(updateClock, 1000);

// ── Language ──────────────────────────────────────────────────────────────────
const LANGS = {
  auto: { display: '🌐 AUTO', code: '' },
  en:   { display: '🇺🇸 EN',   code: 'en-US' },
  ceb:  { display: '🇵🇭 CEB',  code: 'fil-PH' },
  fil:  { display: '🇵🇭 FIL',  code: 'fil-PH' },
  es:   { display: '🇪🇸 ES',   code: 'es-ES' },
  ko:   { display: '🇰🇷 KO',   code: 'ko-KR' },
};

// ── TTS bootstrap ─────────────────────────────────────────────────────────────
let availableVoices    = [];
let speechUnlocked     = false;
let speakingGuardTimer = null;

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  availableVoices = window.speechSynthesis.getVoices() || [];
}

function primeSpeech() {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.resume();
  loadVoices();
}

function unlockSpeechFromGesture() {
  if (!('speechSynthesis' in window) || speechUnlocked) return;
  try {
    const unlock = new SpeechSynthesisUtterance(' ');
    unlock.volume = 0;
    window.speechSynthesis.speak(unlock);
    window.speechSynthesis.cancel();
    speechUnlocked = true;
  } catch { /* no-op */ }
}

function waitForVoices(timeoutMs = 1200) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  loadVoices();
  if (availableVoices.length) return Promise.resolve();
  return new Promise(resolve => {
    const started = Date.now();
    const timer = setInterval(() => {
      loadVoices();
      if (availableVoices.length || Date.now() - started >= timeoutMs) {
        clearInterval(timer);
        resolve();
      }
    }, 100);
  });
}

// Pick best voice: prefer language match + gender match
function pickVoice(langCode, gender) {
  if (!availableVoices.length) return null;
  const norm  = (langCode || 'en-US').toLowerCase();
  const short = norm.split('-')[0];
  const gen   = (gender || 'male').toLowerCase();

  // 1. Exact lang + gender name match
  const exactGender = availableVoices.find(v =>
    v.lang && v.lang.toLowerCase() === norm &&
    v.name && v.name.toLowerCase().includes(gen)
  );
  if (exactGender) return exactGender;

  // 2. Short lang + gender name match
  const shortGender = availableVoices.find(v =>
    v.lang && v.lang.toLowerCase().startsWith(short) &&
    v.name && v.name.toLowerCase().includes(gen)
  );
  if (shortGender) return shortGender;

  // 3. Exact lang match (any gender)
  const exact = availableVoices.find(v => v.lang && v.lang.toLowerCase() === norm);
  if (exact) return exact;

  // 4. Short lang match
  return availableVoices.find(v => v.lang && v.lang.toLowerCase().startsWith(short)) || null;
}

if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
  document.addEventListener('pointerdown', () => {
    primeSpeech();
    unlockSpeechFromGesture();
  }, { once: true });
}

function setLang(lang) {
  S.lang = lang;
  langLabel.textContent = LANGS[lang]?.display ?? '🌐';
  document.querySelectorAll('.lang-pick-btn, .lang-opt').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  langPicker.classList.remove('open');
}

btnLangToggle.addEventListener('click', e => {
  e.stopPropagation();
  langPicker.classList.toggle('open');
});
document.querySelectorAll('.lang-pick-btn').forEach(btn =>
  btn.addEventListener('click', () => setLang(btn.dataset.lang))
);
document.addEventListener('click', e => {
  if (!langPicker.contains(e.target) && e.target !== btnLangToggle)
    langPicker.classList.remove('open');
});

// ── Category ──────────────────────────────────────────────────────────────────
const CAT_PROMPTS = {
  about:    'Tell me about Crystal Prompter',
  specs:    'What are the specifications of Crystal Prompter Cue 24?',
  gallery:  'Show me product photos',
  install:  'How do I install Crystal Prompter?',
  contact:  'How do I order or contact Crystal Prompter?',
};

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    S.category = btn.dataset.category;
    const prompt = CAT_PROMPTS[S.category];
    if (prompt) {
      chatInput.value = prompt;
      unlockSpeechFromGesture();
      sendMessage();
    }
  });
});

// ── Quick Chips ───────────────────────────────────────────────────────────────
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    unlockSpeechFromGesture();
    chatInput.value = chip.dataset.prompt;
    sendMessage();
  });
});

// ── Avatar ────────────────────────────────────────────────────────────────────
const AVATAR_SRC = {
  male:   'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=760&fit=crop&q=80',
  female: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=760&fit=crop&q=80',
};
const AVATAR_FALLBACK = {
  male:   './avatar-male.svg',
  female: './avatar-female.svg',
};
const AVATAR_VIDEO_IDLE = './steady-avatar.mp4';
const AVATAR_VIDEO_ABOUT = './about-avatar.mp4';
const AVATAR_VIDEO_SPECS = './specs-avatar.mp4';
const AVATAR_VIDEO_PRICE = './price-avatar.mp4';

function setAvatar(gender) {
  S.gender = gender;
  avatarImg.src = AVATAR_SRC[gender];
  avatarImg.onerror = () => { avatarImg.src = AVATAR_FALLBACK[gender]; };
  document.querySelectorAll('.gender-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.gender === gender);
  });
}

function setAvatarVideoSource(src) {
  if (!avatarVideo || !avatarVideoSource || !src) return;
  if (avatarVideoSource.getAttribute('src') === src) return;
  avatarVideoSource.setAttribute('src', src);
  avatarVideo.load();
}

function setAboutAvatarMode(on) {
  const isAbout = Boolean(on && avatarVideo);
  avatarStage.classList.toggle('about-video', isAbout);

  if (!avatarVideo) return;

  if (isAbout) {
    setAvatarVideoSource(AVATAR_VIDEO_ABOUT);
    avatarVideo.loop = false;
    avatarVideo.muted = false;
    avatarVideo.volume = 1;
    try { avatarVideo.currentTime = 0; } catch (_) { /* no-op */ }
    const playPromise = avatarVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
    return;
  }

  try {
    avatarVideo.pause();
    avatarVideo.currentTime = 0;
  } catch (_) { /* no-op */ }
}

function setIdleAvatarMode() {
  if (!avatarVideo) return;
  avatarStage.classList.add('about-video');
  setAvatarVideoSource(AVATAR_VIDEO_IDLE);
  avatarVideo.loop = true;
  avatarVideo.muted = true;
  avatarVideo.volume = 0;
  const playPromise = avatarVideo.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
}

function playSpecsAvatarOnce() {
  if (!avatarVideo) return;
  avatarStage.classList.add('about-video');
  setAvatarVideoSource(AVATAR_VIDEO_SPECS);
  avatarVideo.loop = false;
  avatarVideo.muted = false;
  avatarVideo.volume = 1;
  try { avatarVideo.currentTime = 0; } catch (_) { /* no-op */ }
  const playPromise = avatarVideo.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
}

function playPriceAvatarOnce() {
  if (!avatarVideo) return;
  avatarStage.classList.add('about-video');
  setAvatarVideoSource(AVATAR_VIDEO_PRICE);
  avatarVideo.loop = false;
  avatarVideo.muted = false;
  avatarVideo.volume = 1;
  try { avatarVideo.currentTime = 0; } catch (_) { /* no-op */ }
  const playPromise = avatarVideo.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
}

function stopAvatarPlayback() {
  if (!avatarVideo) return;
  try {
    avatarVideo.pause();
    avatarVideo.currentTime = 0;
  } catch (_) { /* no-op */ }
  avatarStage.classList.remove('about-video');
}

if (avatarVideo) {
  avatarVideo.addEventListener('ended', () => {
    const currentSrc = avatarVideoSource?.getAttribute('src') || '';
    if (
      currentSrc === AVATAR_VIDEO_ABOUT ||
      currentSrc === AVATAR_VIDEO_SPECS ||
      currentSrc === AVATAR_VIDEO_PRICE
    ) {
      setIdleAvatarMode();
    }
  });
}

document.querySelectorAll('.gender-btn').forEach(btn =>
  btn.addEventListener('click', () => setAvatar(btn.dataset.gender))
);

function setSpeaking(on) {
  avatarStage.classList.toggle('speaking', on);
  avStatus.innerHTML = on
    ? '<span class="dot" style="background:#f59e0b"></span>Speaking...'
    : '<span class="dot"></span>Online';
}

// ── Settings ──────────────────────────────────────────────────────────────────
function openSettings()  { settingsOverlay.classList.add('open');    settingsOverlay.setAttribute('aria-hidden','false'); }
function closeSettings() { settingsOverlay.classList.remove('open'); settingsOverlay.setAttribute('aria-hidden','true');  }
btnSettings.addEventListener('click', openSettings);
btnCloseSettings.addEventListener('click', closeSettings);
settingsOverlay.addEventListener('click', e => { if (e.target === settingsOverlay) closeSettings(); });

document.querySelectorAll('.swatch[data-theme]').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');
    document.body.className = document.body.className.split(' ').filter(c => !c.startsWith('theme-')).join(' ');
    document.body.classList.add(`theme-${sw.dataset.theme}`);
    document.documentElement.style.removeProperty('--bg-from');
    document.documentElement.style.removeProperty('--bg-to');
    document.documentElement.style.removeProperty('--accent');
  });
});

document.querySelector('.custom-swatch').addEventListener('click', () => { customColor.click(); });
customColor.addEventListener('input', () => {
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  document.body.className = document.body.className.split(' ').filter(c => !c.startsWith('theme-')).join(' ');
  const hex = customColor.value;
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  const dark = `#${Math.floor(r*0.55).toString(16).padStart(2,'0')}${Math.floor(g*0.55).toString(16).padStart(2,'0')}${Math.floor(b*0.55).toString(16).padStart(2,'0')}`;
  document.documentElement.style.setProperty('--bg-from', hex);
  document.documentElement.style.setProperty('--bg-to', dark);
  document.documentElement.style.setProperty('--accent', dark);
});

document.querySelectorAll('.lang-opt').forEach(btn =>
  btn.addEventListener('click', () => setLang(btn.dataset.lang))
);

// ── Voice / Mic ───────────────────────────────────────────────────────────────
const MIC_SVG = `<svg viewBox="0 0 24 24" fill="currentColor">
  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
  <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
</svg>`;
const KB_SVG = `<svg viewBox="0 0 24 24" fill="currentColor">
  <path d="M20 5H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 5H5v-2h2v2zm10 0H7v-2h10v2zm0-3h-2v-2h2v2zm0-3h-2V8h2v2zm3 6h-2v-2h2v2z"/>
</svg>`;

let recognition = null;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.continuous     = false;
  recognition.interimResults = true;

  recognition.onstart = () => {
    S.recording = true;
    btnMic.classList.add('recording');
  };
  recognition.onresult = e => {
    const t = Array.from(e.results).map(r => r[0].transcript).join('');
    chatInput.value = t;
    if (e.results[e.results.length - 1].isFinal) {
      S.recording = false;
      btnMic.classList.remove('recording');
      sendMessage();
    }
  };
  recognition.onerror = recognition.onend = () => {
    S.recording = false;
    btnMic.classList.remove('recording');
  };
}

function stopSpeechAndRecording() {
  clearTimeout(speakingGuardTimer);
  setSpeaking(false);
  stopAvatarPlayback();

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  if (recognition && S.recording) {
    try { recognition.stop(); } catch (_) {}
  }
}

window.addEventListener('message', (event) => {
  if (event.origin !== window.location.origin) return;
  if (event.data && event.data.type === 'AVCHAT_STOP_AUDIO') {
    stopSpeechAndRecording();
  }
});

function toggleKbMode(on) {
  S.kbMode = on;
  micIcon.innerHTML = on ? KB_SVG : MIC_SVG;
  btnMic.classList.toggle('kb-mode', on);
  if (on) chatInput.focus();
}

btnMic.addEventListener('click', () => {
  const now = Date.now();
  const gap  = now - S.lastTap;
  S.lastTap  = now;

  if (gap < 350) { toggleKbMode(!S.kbMode); return; }
  if (S.kbMode)  { chatInput.focus(); return; }
  if (!recognition) { toggleKbMode(true); return; }

  if (S.recording) {
    recognition.stop();
  } else {
    const langKey = S.lang === 'auto' ? 'en' : S.lang;
    recognition.lang = LANGS[langKey]?.code || 'en-US';
    try { recognition.start(); } catch (_) {}
  }
});

// ── Chat messages ─────────────────────────────────────────────────────────────
function addMsg(text, role) {
  const el = document.createElement('div');
  el.className = `msg-bubble ${role}`;
  el.textContent = text;
  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return el;
}

function addTyping() {
  const el = document.createElement('div');
  el.className = 'msg-bubble typing';
  el.id = 'typingEl';
  el.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return el;
}

// Rich HTML message (gallery, video)
function addRichBubble(html) {
  const el = document.createElement('div');
  el.className = 'msg-bubble ai msg-rich';
  el.innerHTML = html;
  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return el;
}

function addGalleryMsg(images) {
  const valid = images.filter(Boolean);
  if (!valid.length) return;
  const thumbs = valid.map(src =>
    `<a href="${src}" target="_blank" rel="noopener">
       <img class="gallery-thumb" src="${src}" alt="Crystal Prompter" loading="lazy"
            onerror="this.closest('a').style.display='none'">
     </a>`
  ).join('');
  addRichBubble(`
    <div class="gallery-label">📸 Product Gallery</div>
    <div class="gallery-grid">${thumbs}</div>
  `);
}

function addVideoMsg(videoId) {
  if (!videoId) return;
  addRichBubble(`
    <div class="video-label">🎬 Demo Video</div>
    <div class="video-frame">
      <iframe
        src="https://www.youtube.com/embed/${videoId}"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
  `);
}

// Input popup (floating preview above input bar)
let inputPopupTimer = null;
function ensureInputPopup() {
  let popup = document.getElementById('inputPopup');
  if (!popup) {
    popup = document.createElement('div');
    popup.id = 'inputPopup';
    popup.className = 'input-popup';
    inputBar.appendChild(popup);
  }
  return popup;
}
function showInputPopup(text, type = 'ai') {
  const popup = ensureInputPopup();
  popup.textContent = text;
  popup.classList.remove('show','error');
  if (type === 'error') popup.classList.add('error');
  void popup.offsetWidth;
  popup.classList.add('show');
  clearTimeout(inputPopupTimer);
  inputPopupTimer = setTimeout(() => popup.classList.remove('show'), 4500);
}

const ABOUT_QUESTIONS = [
  'What is your company about?',
  'Can you tell me more about your company?',
  'When was your company founded?',
  'Who is the founder of your company?',
  'What services do you offer?',
  'What products do you specialize in?',
  'Where is your company located?',
  'Do you have a showroom or office?',
  'What makes your company different from others?',
  'What is your mission and vision?',
  'What kind of products do you manufacture?',
  'Are your products made locally or imported?',
  'Do you offer customized products?',
  'What industries do you serve?',
  'Do you export internationally?',
  'How many years have you been in business?',
  'Do you have certifications?',
  'Can I see your portfolio or previous projects?',
  'Do you have customer reviews?',
  'Are you an official manufacturer or distributor?',
];

function showAboutQuestionsAsBubbles() {
  const items = ABOUT_QUESTIONS
    .map(line => `<div class="about-q-item">${line}</div>`)
    .join('');
  addRichBubble(`
    <div class="about-q-title">What do you want to know?</div>
    <div class="about-q-grid">${items}</div>
  `);
}

function showSpecsSeriesGrid() {
  addRichBubble(`
    <div class="about-q-title">Here is the List of our Products?</div>
    <div class="specs-series-grid">
      <div class="specs-series-item">Spot Series</div>
      <div class="specs-series-item">Cue Series</div>
      <div class="specs-series-item">Framer Series</div>
      <div class="specs-series-item">Mime Series</div>
    </div>
  `);
}

function showPriceSeriesGrid() {
  addRichBubble(`
    <div class="about-q-title">These are the prices of our products.</div>
    <div class="price-series-grid">
      <div class="price-series-item">Rent<br>&amp;<br>Negotiable</div>
      <div class="price-series-item">$ 100,000</div>
      <div class="price-series-item">$ 150,000</div>
      <div class="price-series-item">$ 175,000</div>
      <div class="price-series-item">$ 200,000</div>
    </div>
  `);
}

// ── Send / KB lookup ──────────────────────────────────────────────────────────
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    unlockSpeechFromGesture();
    sendMessage();
  }
});
btnSend.addEventListener('click', () => {
  unlockSpeechFromGesture();
  sendMessage();
});

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text || S.loading) return;

  chatInput.value = '';
  S.loading    = true;
  btnSend.disabled = true;

  const typing = addTyping();
  setSpeaking(false);

  // Determine response language
  const responseLang = S.lang === 'auto' ? detectLanguage(text) : S.lang;

  // Simulate brief "thinking" delay for natural feel
  await new Promise(r => setTimeout(r, 400 + Math.random() * 350));

  typing.remove();

  const isSpecsPrompt = /\b(spec|specs|specification|specifications)\b/i.test(text);
  const isPricePrompt = /\b(price|pricing|cost|how much|rent|negotiable|dollar|usd)\b/i.test(text);
  let result = findAnswer(text, responseLang);

  if (isSpecsPrompt && result && result.id !== 'specs') {
    const forcedSpecs = findAnswer('specification', responseLang);
    if (forcedSpecs && forcedSpecs.id === 'specs') {
      result = forcedSpecs;
    }
  }
  if (isPricePrompt && result && result.id !== 'price') {
    const forcedPrice = findAnswer('price', responseLang);
    if (forcedPrice && forcedPrice.id === 'price') {
      result = forcedPrice;
    }
  }

  if (result) {
    const isAbout = result.id === 'about';
    const isSpecs = result.id === 'specs' || isSpecsPrompt;
    const isPrice = result.id === 'price' || isPricePrompt;

    if (isAbout) {
      setAboutAvatarMode(true);
    } else if (isSpecs) {
      playSpecsAvatarOnce();
    } else if (isPrice) {
      playPriceAvatarOnce();
    } else {
      setAboutAvatarMode(false);
    }

    if (isAbout) {
      chatMessages.innerHTML = '';
      showAboutQuestionsAsBubbles();
      setSpeaking(false);
    } else if (isSpecs) {
      chatMessages.innerHTML = '';
      showSpecsSeriesGrid();
      setSpeaking(false);
    } else if (isPrice) {
      chatMessages.innerHTML = '';
      showPriceSeriesGrid();
      setSpeaking(false);
    } else {
      addMsg(result.text, 'ai');
      showInputPopup(result.text, 'ai');
    }

    if (result.showGallery && PRODUCT.images.some(Boolean)) {
      addGalleryMsg(PRODUCT.images);
    }
    if (result.showVideo && PRODUCT.videoId) {
      addVideoMsg(PRODUCT.videoId);
    }

    if (!isAbout && !isSpecs && !isPrice) {
      speak(result.text, responseLang);
    }
  }

  S.loading       = false;
  btnSend.disabled = false;
}

// ── TTS + avatar animation ────────────────────────────────────────────────────
async function speak(text, langOverride) {
  if (!('speechSynthesis' in window)) return;
  const safeText = String(text || '').replace(/\s+/g,' ').trim();
  if (!safeText) return;

  primeSpeech();
  unlockSpeechFromGesture();
  await waitForVoices();
  loadVoices();
  window.speechSynthesis.cancel();
  clearTimeout(speakingGuardTimer);

  // Determine language code for TTS
  const langKey  = (langOverride && langOverride !== 'auto') ? langOverride : (S.lang !== 'auto' ? S.lang : 'en');
  const langCode = LANGS[langKey]?.code || 'en-US';

  setSpeaking(true);
  const utter = new SpeechSynthesisUtterance(safeText);
  utter.lang   = langCode;
  const voice  = pickVoice(langCode, S.gender);
  if (voice) utter.voice = voice;
  utter.volume = 1;
  utter.rate   = 0.92;
  // Gender pitch: female = higher, male = lower
  utter.pitch  = S.gender === 'female' ? 1.3 : 0.85;

  let retried = false;
  utter.onstart = () => { speechUnlocked = true; };
  utter.onend   = () => setSpeaking(false);
  utter.onerror = () => {
    if (retried) { setSpeaking(false); return; }
    retried = true;
    window.speechSynthesis.resume();
    setTimeout(() => {
      try { window.speechSynthesis.speak(utter); } catch { setSpeaking(false); }
    }, 120);
  };

  window.speechSynthesis.speak(utter);
  speakingGuardTimer = setTimeout(() => setSpeaking(false), Math.min(safeText.length * 65, 12000));
}

// ── Keyboard shortcuts ────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSettings(); langPicker.classList.remove('open'); }
});

// ── Init ──────────────────────────────────────────────────────────────────────
setLang('en');
setAvatar('male');
setIdleAvatarMode();
