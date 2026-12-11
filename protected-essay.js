/**
 * Protected Essay & Guide Script (View-Only Mode)
 * Shared by fear-of-being-too-much.html and the-art-of-learning.html
 */
(function () {
  'use strict';

  let toastTimeout = null;

  function showSecurityToast(message) {
    const toast = document.getElementById('securityToast');
    const toastMsg = document.getElementById('securityToastMsg');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message || 'Content is view-only. Copying and downloading are restricted.';
    toast.classList.add('show');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function handleProtectedAction(e, reason) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    showSecurityToast(reason || 'Protected document: copying, printing, and downloading are disabled.');
    return false;
  }

  // 1. Prevent Right-Click Context Menu
  document.addEventListener('contextmenu', (e) => {
    handleProtectedAction(e, "Right-click is disabled to protect author's original work.");
  });

  // 2. Prevent Copy, Cut, and Paste events
  document.addEventListener('copy', (e) => {
    handleProtectedAction(e, 'Text copying is disabled on this view-only document.');
  });
  document.addEventListener('cut', (e) => {
    handleProtectedAction(e, 'Cut command is disabled on this view-only document.');
  });
  document.addEventListener('paste', (e) => {
    e.preventDefault();
  });

  // 3. Prevent Selection Start and Dragging
  document.addEventListener('selectstart', (e) => {
    e.preventDefault();
    return false;
  });
  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
    return false;
  });

  // 4. Intercept Keyboard Shortcuts (Ctrl+C, Ctrl+X, Ctrl+A, Ctrl+P, Ctrl+S, Ctrl+U)
  document.addEventListener('keydown', (e) => {
    const isCtrlOrMeta = e.ctrlKey || e.metaKey;
    if (!isCtrlOrMeta) return;

    const k = e.key.toLowerCase();
    if (k === 'c' || k === 'x') {
      handleProtectedAction(e, 'Copying is restricted on this document.');
    } else if (k === 'a') {
      handleProtectedAction(e, 'Selecting text is disabled.');
    } else if (k === 'p') {
      handleProtectedAction(e, 'Printing and saving to PDF are disabled.');
    } else if (k === 's') {
      handleProtectedAction(e, 'Saving document is disabled.');
    } else if (k === 'u') {
      handleProtectedAction(e, 'Source inspection is restricted.');
    }
  });

  // 5. Spotlight & Reading Progress Bar
  window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
    document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
  });

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (height <= 0) return;
    const scrolled = (winScroll / height) * 100;
    const bar = document.getElementById('progressBar');
    if (bar) bar.style.width = scrolled + '%';
  });

  // 6. Theme Toggle (Dark / Light)
  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    const themeText = document.getElementById('themeText');
    const themeIcon = document.querySelector('#themeBtn i');
    if (theme === 'light') {
      if (themeText) themeText.textContent = 'Dark';
      if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
    } else {
      if (themeText) themeText.textContent = 'Light';
      if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
    }
  }

  function toggleTheme() {
    const current = document.body.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  }

  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // 7. Creature Runner Scout (Patrol)
  function triggerCreatureRun() {
    const runner = document.getElementById('creatureRunner');
    if (!runner) return;
    runner.classList.add('active');
    setTimeout(() => {
      runner.classList.remove('active');
      setTimeout(triggerCreatureRun, 10000);
    }, 9200);
  }
  setTimeout(triggerCreatureRun, 2000);
})();
