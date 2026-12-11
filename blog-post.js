/**
 * Research Note Coming Soon Script (blog-post.html)
 */
(function () {
  'use strict';

  // Theme toggle
  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    const themeText = document.getElementById('themeText');
    const themeIcon = document.querySelector('#themeBtn i');
    if (!themeText || !themeIcon) return;

    if (theme === 'dark') {
      themeText.textContent = 'Light';
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      themeText.textContent = 'Dark';
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  function toggleTheme() {
    const current = document.body.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  }

  const saved = localStorage.getItem('theme') || 'light';
  if (saved === 'dark') {
    applyTheme('dark');
  }

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // Article reading progress bar
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (height <= 0) return;
    const scrolled = (winScroll / height) * 100;
    const bar = document.getElementById('progressBar');
    if (bar) bar.style.width = scrolled + '%';
  });

  // Auto-render math via KaTeX
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof renderMathInElement !== 'undefined') {
      renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ]
      });
    }
  });

  // Interactive Ground Creature Runner (10s Interval)
  let isCreatureRunning = false;
  let creatureTimer = null;
  let bubbleTimeout = null;
  const CREATURE_RUN_MS = 9000;
  const CREATURE_REAPPEAR_MS = 10000;

  const creaturePhrases = [
    '⚡ Firmware Integrity: Verified!',
    '🐾 Scurrying along the research post...',
    '🔒 ESP32 Security Audit: 100% OK!',
    '⚙️ Cyber Flying Squirrel on Ground Patrol!',
    "📖 Happy reading Dhananjay's note!"
  ];

  function triggerCreatureRun() {
    const runner = document.getElementById('creatureRunner');
    if (!runner || isCreatureRunning) return;

    if (creatureTimer) clearTimeout(creatureTimer);

    isCreatureRunning = true;
    runner.style.animationPlayState = 'running';
    runner.classList.remove('active', 'scared');
    void runner.offsetWidth;
    runner.classList.add('active');

    setTimeout(() => {
      runner.classList.remove('active');
      isCreatureRunning = false;
      creatureTimer = setTimeout(triggerCreatureRun, CREATURE_REAPPEAR_MS);
    }, CREATURE_RUN_MS);
  }

  function playCreatureSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1040, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.27);
    } catch (err) {}
  }

  function handleCreatureClick(e) {
    e.stopPropagation();
    const runner = document.getElementById('creatureRunner');
    const bubble = document.getElementById('creatureBubble');
    if (!runner || !bubble) return;

    playCreatureSound();

    runner.style.animationPlayState = 'paused';
    runner.classList.add('scared');
    setTimeout(() => runner.classList.remove('scared'), 650);

    const phrase = creaturePhrases[Math.floor(Math.random() * creaturePhrases.length)];
    bubble.textContent = phrase;
    bubble.classList.add('show');

    if (bubbleTimeout) clearTimeout(bubbleTimeout);
    bubbleTimeout = setTimeout(() => {
      bubble.classList.remove('show');
      runner.style.animationPlayState = 'running';
    }, 2600);
  }

  const creatureRunner = document.getElementById('creatureRunner');
  if (creatureRunner) {
    creatureRunner.addEventListener('click', handleCreatureClick);
  }

  setTimeout(triggerCreatureRun, 1500);
})();
