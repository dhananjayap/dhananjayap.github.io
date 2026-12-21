/**
 * Academic Portfolio & Telemetry Dashboard Script (index.html)
 * Externalized for strict Content Security Policy (no 'unsafe-inline' scripts)
 */
(function () {
  'use strict';

  // 1. Mouse Spotlight Tracker
  window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
    document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
  });

  // 2. 3D Tilt on the Rectangular Portrait Card
  const portraitCard = document.getElementById('portraitCard');
  if (portraitCard) {
    portraitCard.addEventListener('mousemove', (e) => {
      const rect = portraitCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      portraitCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    portraitCard.addEventListener('mouseleave', () => {
      portraitCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // 3. Live Telemetry Clock (Kozhikode, IST)
  function updateClock() {
    const now = new Date();
    const options = {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    const istTime = now.toLocaleTimeString('en-GB', options);
    const clockEl = document.getElementById('liveClock');
    if (clockEl) clockEl.textContent = `IST ${istTime}`;
  }
  setInterval(updateClock, 1000);
  updateClock();

  // 4. Theme Toggle (Institutional Dark / Light)
  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    const themeText = document.getElementById('themeText');
    const themeIcon = document.querySelector('#themeBtn i');
    if (themeText && themeIcon) {
      if (theme === 'light') {
        themeText.textContent = 'Dark';
        themeIcon.className = 'fa-solid fa-moon';
      } else {
        themeText.textContent = 'Light';
        themeIcon.className = 'fa-solid fa-sun';
      }
    }
  }

  function toggleTheme() {
    const current = document.body.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  }

  applyTheme(localStorage.getItem('portfolio-theme') || 'dark');

  // 4b. Responsive Mobile Drawer Navigation Handlers (3-Bar Options)
  function closeMobileNav() {
    const drawer = document.getElementById('mobileNavDrawer');
    const overlay = document.getElementById('mobileDrawerOverlay');
    const toggleBtn = document.getElementById('mobileNavToggle');
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    if (toggleBtn) toggleBtn.classList.remove('active');
    document.body.style.overflow = '';
  }

  function toggleMobileNav(e) {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    const drawer = document.getElementById('mobileNavDrawer');
    const overlay = document.getElementById('mobileDrawerOverlay');
    const toggleBtn = document.getElementById('mobileNavToggle');
    if (!drawer) return;

    if (drawer.classList.contains('open')) {
      closeMobileNav();
    } else {
      drawer.classList.add('open');
      if (overlay) overlay.classList.add('show');
      if (toggleBtn) toggleBtn.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function mobileJumpTo(targetSelector) {
    closeMobileNav();
    setTimeout(() => {
      const target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  }

  document.addEventListener('click', (e) => {
    const drawer = document.getElementById('mobileNavDrawer');
    const toggleBtn = document.getElementById('mobileNavToggle');
    if (drawer && drawer.classList.contains('open')) {
      if (!drawer.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target))) {
        closeMobileNav();
      }
    }
  });

  // 5. Scroll Progress Indicator & Scrollspy
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (height > 0) {
      const scrolled = (winScroll / height) * 100;
      const bar = document.getElementById('progressBar');
      if (bar) bar.style.width = scrolled + '%';
    }

    const sections = ['identity', 'works', 'console', 'curriculum', 'notes'];
    let currentSection = '';
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 180) currentSection = id;
      }
    });
    if (currentSection) {
      document.querySelectorAll('.nav-links a, .mobile-drawer-links a').forEach((a) => {
        if (a.getAttribute('href') === '#' + currentSection) {
          a.classList.add('active');
        } else {
          a.classList.remove('active');
        }
      });
    }
  });

  // 6. Kinetic Typewriter Title
  const typewriterPhrases = [
    'ECE Undergraduate &bull; Multidisciplinary Technology',
    'B.Tech ECE Student &bull; AWH Engineering (KTU)',
    'Innovation, Research &amp; IoT Exploration',
    'YIP 9.0 K-DISC Shortlisted Innovator',
    'Cybersecurity &amp; AI Systems Learner',
    'Isha Foundation Volunteer'
  ];
  let tPhraseIdx = 0;
  let tCharIdx = 0;
  let tIsDeleting = false;
  const typewriterEl = document.getElementById('typewriter');

  function typeLoop() {
    if (!typewriterEl) return;
    const current = typewriterPhrases[tPhraseIdx];
    if (tIsDeleting) {
      typewriterEl.innerHTML = current.substring(0, tCharIdx - 1);
      tCharIdx--;
    } else {
      typewriterEl.innerHTML = current.substring(0, tCharIdx + 1);
      tCharIdx++;
    }

    let speed = tIsDeleting ? 25 : 55;

    if (!tIsDeleting && tCharIdx === current.length) {
      speed = 2000;
      tIsDeleting = true;
    } else if (tIsDeleting && tCharIdx === 0) {
      tIsDeleting = false;
      tPhraseIdx = (tPhraseIdx + 1) % typewriterPhrases.length;
      speed = 350;
    }

    setTimeout(typeLoop, speed);
  }
  typeLoop();

  // 7. Interactive RF Signal Wave Oscillogram with Band Selector
  let waveConfig = {
    freq1: 0.04,
    freq2: 0.08,
    amp1: 14,
    amp2: 4,
    speed: 0.045,
    color: '#ff6a00'
  };

  function setBand(type, btn) {
    document.querySelectorAll('.wave-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const ind = document.getElementById('bandIndicator');
    if (!ind) return;

    if (type === 'wifi') {
      waveConfig = { freq1: 0.04, freq2: 0.08, amp1: 14, amp2: 4, speed: 0.045, color: '#ff6a00' };
      ind.textContent = 'BAND: 2.4 GHz WiFi (802.11 b/g/n)';
    } else if (type === 'ble') {
      waveConfig = { freq1: 0.08, freq2: 0.16, amp1: 8, amp2: 3, speed: 0.08, color: '#10b981' };
      ind.textContent = 'BAND: BLE 5.0 (2.402 - 2.480 GHz)';
    } else if (type === 'lora') {
      waveConfig = { freq1: 0.015, freq2: 0.03, amp1: 20, amp2: 5, speed: 0.02, color: '#ffb703' };
      ind.textContent = 'BAND: LoRa Sub-GHz (868 / 915 MHz)';
    } else if (type === 'crypto') {
      waveConfig = { freq1: 0.12, freq2: 0.24, amp1: 16, amp2: 8, speed: 0.11, color: '#ff2a00' };
      ind.textContent = 'BUS: AES-256 SPI Flash Encryption';
    }
  }

  (function initWaveCanvas() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let t = 0;

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = 55;
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#181a24';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = waveConfig.color;

      const mid = canvas.height / 2;
      for (let x = 0; x < canvas.width; x++) {
        const y =
          mid +
          Math.sin(x * waveConfig.freq1 + t) * waveConfig.amp1 * Math.cos(x * 0.01 + t * 0.5) +
          Math.sin(x * waveConfig.freq2 + t * 1.5) * waveConfig.amp2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      t += waveConfig.speed;
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // 8. Interactive Hero Particle Mesh Canvas
  (function initInteractiveCanvas() {
    const canvas = document.getElementById('interactiveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    const particles = [];
    const mouse = { x: null, y: null, radius: 110 };

    function resize() {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    const colors = ['#ff2a00', '#ff6a00', '#ffb703'];
    const count = Math.min(Math.floor(width / 22), 48);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0) {
            p.x += (dx / dist) * 1.6;
            p.y += (dy / dist) * 1.6;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 85) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 106, 0, ${0.28 * (1 - dist / 85)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  })();

  // 9. Interactive Cryptographic Verification Engine Simulator
  let isVerifying = false;
  function runCryptoVerification() {
    if (isVerifying) return;
    isVerifying = true;

    const btn = document.getElementById('runCryptoBtn');
    const display = document.getElementById('labDisplay');
    const bar = document.getElementById('labBar');
    const stat = document.getElementById('labStat');
    if (!btn || !display || !bar || !stat) return;

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Running Verification...';
    stat.innerHTML =
      '<span class="status-dot" style="background-color:var(--accent-yellow); box-shadow:0 0 10px var(--accent-yellow);"></span> VERIFYING HARDWARE';
    display.innerHTML = '';
    bar.style.width = '0%';

    const steps = [
      { msg: '[STAGE 1/4] Reading write-protected eFuse Block 0 (RSA-3072 PubKey Digest)...', delay: 400, pct: 25 },
      { msg: '[STAGE 2/4] Computing SHA-256 integrity hash over binary image (0x1000 - 0x1E0000)...', delay: 900, pct: 55 },
      { msg: '[STAGE 3/4] Authenticating ECDSA signature using constant-time comparator...', delay: 1400, pct: 85 },
      { msg: '[STAGE 4/4] Hardware Root of Trust Authenticated &bull; Memory Integrity: 100% [PASSED]', delay: 1900, pct: 100 }
    ];

    steps.forEach((s, idx) => {
      setTimeout(() => {
        const line = document.createElement('div');
        if (idx === steps.length - 1) {
          line.style.color = '#10b981';
          line.style.fontWeight = 'bold';
        } else {
          line.style.color = '#e4e4e7';
        }
        line.innerHTML = s.msg;
        display.appendChild(line);
        display.scrollTop = display.scrollHeight;
        bar.style.width = s.pct + '%';

        if (idx === steps.length - 1) {
          isVerifying = false;
          btn.disabled = false;
          btn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Rerun Verification';
          stat.innerHTML = '<span class="status-dot"></span> ROOT OF TRUST VERIFIED';
          showToast('ESP32 Cryptographic Benchmark: 100% PASSED');
        }
      }, s.delay);
    });
  }

  // 10. 3D Perspective Tilt on Project Cards
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.018, 1.018, 1.018)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  // 11. Instant Category Filter
  function filterCategory(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach((card) => {
      if (cat === 'all' || card.getAttribute('data-category') === cat) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.opacity = '1';
        }, 30);
      } else {
        card.style.display = 'none';
      }
    });
  }

  // 12. Interactive Cyber Command Console (Shell)
  function handleConsoleInput(e) {
    e.preventDefault();
    const input = document.getElementById('consoleInput');
    if (!input) return;
    const cmd = input.value.trim().toLowerCase();
    if (cmd) {
      runConsoleCmd(cmd);
      input.value = '';
    }
  }

  function runConsoleCmd(cmd) {
    const body = document.getElementById('consoleBody');
    if (!body) return;

    const pLine = document.createElement('div');
    pLine.className = 'console-line';
    const promptSpan = document.createElement('span');
    promptSpan.className = 'console-prompt';
    promptSpan.textContent = 'dhananjay@node:~$';
    const cmdSpan = document.createElement('span');
    cmdSpan.style.color = '#ffffff';
    cmdSpan.textContent = ' ' + cmd;
    pLine.appendChild(promptSpan);
    pLine.appendChild(cmdSpan);
    body.appendChild(pLine);

    const rLine = document.createElement('div');
    rLine.className = 'console-line';

    switch (cmd) {
      case 'help':
        rLine.innerHTML = `
          <div style="color: var(--accent-yellow); margin-bottom: 3px;">Telemetry & system commands available:</div>
          <div>&bull; <span class="console-cmd-tag">about</span> - Identity summary & research goals</div>
          <div>&bull; <span class="console-cmd-tag">skills</span> - Inspect verified toolstack & competencies</div>
          <div>&bull; <span class="console-cmd-tag">projects</span> - Active hardware & software implementations</div>
          <div>&bull; <span class="console-cmd-tag">notes</span> - Research publications & psychology essays</div>
          <div>&bull; <span class="console-cmd-tag">education</span> - Institutional credentials & milestones</div>
          <div>&bull; <span class="console-cmd-tag">telemetry</span> - Query live ESP32 & ECE carrier status</div>
          <div>&bull; <span class="console-cmd-tag">creature</span> - Deploy cyber squirrel scout across ground</div>
          <div>&bull; <span class="console-cmd-tag">contact</span> - Verified emails and network links</div>
          <div>&bull; <span class="console-cmd-tag">clear</span> - Flush console buffer</div>
        `;
        break;
      case 'about':
        rLine.innerHTML = `
          <div class="console-highlight">DHANANJAY A P &bull; ECE UNDERGRADUATE</div>
          <div style="margin-bottom: 5px;">Electronics and Communication Engineering undergraduate at AWH Engineering College (KTU 2024 Scheme) exploring electronics, software development, cybersecurity, AI, and IoT.</div>
          <div style="margin-bottom: 5px;">YIP 9.0 (K-DISC) Shortlisted innovator (SURAKSHA Wearable), Google DevFest Kozhikode 2026 &amp; IEDC Thrissur Summit 2026 participant.</div>
          <div style="color: var(--text-muted); font-size: 0.82rem;">Active Isha Foundation volunteer focused on turning real-world challenges into practical technology-driven solutions.</div>
        `;
        break;
      case 'skills':
        rLine.innerHTML = `
          <div style="color: var(--accent-yellow);">Technical Competency:</div>
          <div>&bull; Programming &amp; Web: Python, Java, HTML5, CSS3, SQL</div>
          <div>&bull; Electronics &amp; IoT: ESP32, Sensor Interfacing, Embedded Systems Fundamentals</div>
          <div>&bull; Cybersecurity &amp; AI: Cybersecurity Fundamentals, Linux (learning), On-Device RAG &amp; Gemma, Agentic Coding</div>
          <div>&bull; Creative Tools: PowerPoint, VN Video Editor, Adobe Premiere Pro, Photography, Videography</div>
        `;
        break;
      case 'projects':
        rLine.innerHTML = `
          <div>1. <span class="console-highlight">BeProd (66-Day Habit PWA)</span>: Offline-first habit reset &amp; streak tracker with Firebase sync, QR friend invites &amp; Service Worker (<a href="https://beprod-gamma.vercel.app/" target="_blank" rel="noopener noreferrer" style="color:var(--accent-yellow);">Live Website</a>).</div>
          <div>2. <span class="console-highlight">Truth &amp; Dare Party</span>: 100% offline neon party PWA with 290+ prompts, Web Audio API SFX &amp; smart cooldowns (<a href="https://dhananjayap.github.io/truth-and-dare-party/" target="_blank" rel="noopener noreferrer" style="color:var(--accent-yellow);">Live Website</a> &bull; <a href="https://github.com/dhananjayap/truth-and-dare-party" target="_blank" rel="noopener noreferrer" style="color:var(--accent-orange);">GitHub</a>).</div>
          <div>3. <span class="console-highlight">SURAKSHA Wearable (YIP 9.0 &bull; K-DISC Shortlisted)</span>: Compact ESP32 safety wearable concept for heartbeat, fall, fatigue, SOS &amp; location monitoring (<a href="https://dhananjayap.github.io/surakshaband/SURAKSHA_3D_AR_Viewer.html" target="_blank" rel="noopener noreferrer" style="color:var(--accent-yellow);">Live Website</a> &bull; <a href="https://github.com/dhananjayap/surakshaband" target="_blank" rel="noopener noreferrer" style="color:var(--accent-orange);">GitHub</a>).</div>
          <div>4. <span class="console-highlight">ANNADATA (Concept)</span>: Digital agricultural marketplace connecting farmers &amp; buyers via pre-harvest listings, live bidding &amp; IVR accessibility.</div>
        `;
        break;
      case 'notes':
      case 'blog':
      case 'psychology':
      case 'essay':
      case 'learning':
        rLine.innerHTML = `
          <div style="color: var(--accent-orange); font-weight: 700; margin-bottom: 4px;">[RESEARCH NOTES &amp; ESSAYS]</div>
          <div>&bull; <a href="the-art-of-learning.html" style="color: var(--accent-yellow); font-weight: bold;">The Art of Learning</a> (Memory enhancement &amp; 10 learning techniques) <span style="color:var(--text-subtle); font-size:0.75rem;">[View-Only]</span></div>
          <div>&bull; <a href="fear-of-being-too-much.html" style="color: var(--accent-yellow); font-weight: bold;">The Fear of Being Too Much</a> (Gen Z, ambition &amp; self-censorship) <span style="color:var(--text-subtle); font-size:0.75rem;">[View-Only]</span></div>
          <div>&bull; <a href="blog-post.html" style="color: var(--text-muted);">Securing the Connected Edge (ESP32)</a> <span style="color:var(--text-subtle); font-size:0.75rem;">[Publishing Soon]</span></div>
        `;
        break;
      case 'education':
        rLine.innerHTML = `
          <div>&bull; <span class="console-highlight">AWH Engineering College</span>: B.Tech ECE (KTU 2024 Scheme, 2026 - 2030)</div>
          <div>&bull; <span class="console-highlight">Google DevFest Kozhikode 2026</span>: Participant &bull; AI, Cybersecurity, On-Device RAG &amp; Gemma</div>
          <div>&bull; <span class="console-highlight">IEDC Thrissur Summit 2026</span>: Participant &bull; Innovation Summit &amp; ESP32 IoT Workshop</div>
          <div>&bull; <span class="console-highlight">LBS Centre</span>: Coursework in Java, HTML, CSS (2024)</div>
          <div>&bull; <span class="console-highlight">Veda Vyasa Vidyalayam</span>: Secondary &amp; Higher Secondary (2012 - 2026)</div>
          <div>&bull; <span style="color: var(--accent-yellow);">Volunteering</span>: Isha Foundation Volunteer</div>
        `;
        break;
      case 'telemetry':
        rLine.innerHTML = `
          <div style="color: var(--accent-green); font-family: monospace;">
            [STATUS: NOMINAL] Carrier Frequency: 2.4 GHz | WiFi/BLE Enabled<br/>
            eFuse Block 0: WRITE_PROTECTED | Flash Encryption: AES-256-XTS<br/>
            Boot ROM Verification: ECDSA SHA-256 Validated | Packet Loss: 0.00%
          </div>
        `;
        break;
      case 'contact':
        rLine.innerHTML = `
          <div>Email: <a href="mailto:palathunkaldhananjay@gmail.com" style="color:var(--accent-orange);">palathunkaldhananjay@gmail.com</a></div>
          <div>GitHub: <a href="https://github.com/dhananjayap" target="_blank" rel="noopener noreferrer" style="color:var(--accent-yellow);">github.com/dhananjayap</a></div>
          <div>LinkedIn: <a href="https://www.linkedin.com/in/dhananjayap10" target="_blank" rel="noopener noreferrer" style="color:var(--accent-orange);">linkedin.com/in/dhananjayap10</a></div>
          <div>Instagram: <a href="https://www.instagram.com/dhananjay_ap/" target="_blank" rel="noopener noreferrer" style="color:var(--accent-yellow);">instagram.com/dhananjay_ap</a></div>
        `;
        break;
      case 'creature':
      case 'squirrel':
      case 'scout':
      case 'pet':
        triggerCreatureRun(true);
        rLine.innerHTML = `
          <div style="color:var(--accent-orange); font-weight:700;">[CYBER-CREATURE DEPLOYED]</div>
          <div>The robotic flying squirrel scout is now scurrying across the ground track!</div>
          <div style="color:var(--text-subtle); font-size:0.8rem;">Runs automatically every 10 seconds. Click on it to interact!</div>
        `;
        break;
      case 'clear':
        body.innerHTML = '';
        return;
      default: {
        const errSpan = document.createElement('span');
        errSpan.style.color = 'var(--accent-red)';
        errSpan.textContent = `Command '${cmd}' not recognized. Type `;
        const helpTag = document.createElement('span');
        helpTag.className = 'console-cmd-tag';
        helpTag.textContent = 'help';
        const suffix = document.createTextNode(' for available commands.');
        errSpan.appendChild(helpTag);
        errSpan.appendChild(suffix);
        rLine.appendChild(errSpan);
      }
    }
    body.appendChild(rLine);
    body.scrollTop = body.scrollHeight;
  }

  // 13. Command Palette Modal (Ctrl + K)
  function openCmdPalette() {
    const overlay = document.getElementById('cmdOverlay');
    const input = document.getElementById('cmdSearchInput');
    if (!overlay || !input) return;
    overlay.style.display = 'flex';
    input.value = '';
    filterCmdList('');
    setTimeout(() => input.focus(), 50);
  }

  function closeCmdPalette() {
    const overlay = document.getElementById('cmdOverlay');
    if (overlay) overlay.style.display = 'none';
  }

  function filterCmdList(query) {
    const q = query.toLowerCase();
    document.querySelectorAll('#cmdList .cmd-item').forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? 'flex' : 'none';
    });
  }

  function jumpTo(selector) {
    closeCmdPalette();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  // 14. Document & Drive Modal Functionality
  function openDriveModal(fileId, title) {
    const modal = document.getElementById('driveModal');
    const frame = document.getElementById('driveFrame');
    const titleEl = document.getElementById('modalTitle');
    const csBox = document.getElementById('modalComingSoon');
    if (!modal || !frame || !titleEl) return;

    if (fileId.endsWith('.pdf')) {
      titleEl.innerHTML = '<i class="fa-solid fa-file-pdf" style="color: var(--accent-red); margin-right: 6px;"></i> ';
      titleEl.appendChild(document.createTextNode(title));
      frame.style.display = 'block';
      if (csBox) csBox.style.display = 'none';
      frame.src = fileId;
    } else if (fileId.endsWith('.html')) {
      titleEl.innerHTML = '<i class="fa-solid fa-brain" style="color: var(--accent-orange); margin-right: 6px;"></i> ';
      titleEl.appendChild(document.createTextNode(title + ' '));
      const badge = document.createElement('span');
      badge.style.fontSize = '0.75rem';
      badge.style.color = 'var(--accent-yellow)';
      badge.style.marginLeft = '8px';
      badge.textContent = '[VIEW-ONLY SECURED]';
      titleEl.appendChild(badge);
      frame.style.display = 'block';
      if (csBox) csBox.style.display = 'none';
      frame.src = fileId;
    } else if (fileId.startsWith('YOUR_')) {
      titleEl.innerHTML = '<i class="fa-solid fa-clock" style="color: var(--accent-yellow); margin-right: 6px;"></i> ';
      titleEl.appendChild(document.createTextNode(title + ' // PENDING PUBLICATION'));
      frame.style.display = 'none';
      frame.src = '';
      if (csBox) {
        csBox.style.display = 'flex';
        const titleTarget = document.getElementById('csDocTitle');
        if (titleTarget) titleTarget.textContent = title;
      }
    } else {
      titleEl.innerHTML = '<i class="fa-brands fa-google-drive" style="color: var(--accent-yellow); margin-right: 6px;"></i> ';
      titleEl.appendChild(document.createTextNode(title));
      frame.style.display = 'block';
      if (csBox) csBox.style.display = 'none';
      frame.src = 'https://drive.google.com/file/d/' + fileId + '/preview';
    }
    modal.style.display = 'flex';
  }

  function closeDriveModal() {
    const modal = document.getElementById('driveModal');
    const frame = document.getElementById('driveFrame');
    const csBox = document.getElementById('modalComingSoon');
    if (frame) frame.src = '';
    if (csBox) csBox.style.display = 'none';
    if (modal) modal.style.display = 'none';
  }

  // 15. Toast & Copy Email
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function copyContact() {
    const email = 'palathunkaldhananjay@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast('Copied: ' + email))
        .catch(() => showToast('Email: ' + email));
    } else {
      showToast('Email: ' + email);
    }
  }

  // 16. KaTeX Math Render on DOM Ready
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

  // 17. Interactive Ground Creature Runner (10s Reappear Interval)
  let isCreatureRunning = false;
  let creatureTimer = null;
  let bubbleTimeout = null;
  const CREATURE_RUN_MS = 9000;
  const CREATURE_REAPPEAR_MS = 10000;

  const creaturePhrases = [
    '⚡ ESP32 Firmware: Secure!',
    '🐾 Scurrying along the Kozhikode node...',
    '🔒 Hardware Root-of-Trust: 100% OK!',
    '⚙️ Cyber Flying Squirrel on Ground Patrol!',
    '🚀 Agentic loops active & executing!',
    "✨ Hi from Dhananjay's site!"
  ];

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
      osc.frequency.exponentialRampToValueAtTime(1450, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.26);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } catch (err) {}
  }

  function triggerCreatureRun(isManual = false) {
    const runner = document.getElementById('creatureRunner');
    if (!runner) return;
    if (isCreatureRunning && !isManual) return;

    if (creatureTimer) clearTimeout(creatureTimer);

    isCreatureRunning = true;
    runner.style.animationPlayState = 'running';
    runner.classList.remove('active', 'scared');
    void runner.offsetWidth;
    runner.classList.add('active');

    if (isManual) {
      showToast('🐾 Cyber Scout deployed across ground!');
    }

    setTimeout(() => {
      runner.classList.remove('active');
      isCreatureRunning = false;
      creatureTimer = setTimeout(() => {
        triggerCreatureRun();
      }, CREATURE_REAPPEAR_MS);
    }, CREATURE_RUN_MS);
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

    showToast(phrase);
  }

  // 18. Declarative DOM Event Bindings (Strict CSP: Zero inline JS)
  document.querySelectorAll('[data-close-mobile-nav]').forEach((el) => {
    el.addEventListener('click', closeMobileNav);
  });

  const mobileNavToggle = document.getElementById('mobileNavToggle');
  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', toggleMobileNav);
  }

  document.querySelectorAll('[data-mobile-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      mobileJumpTo(el.getAttribute('data-mobile-jump'));
    });
  });

  document.querySelectorAll('[data-open-cmd]').forEach((el) => {
    el.addEventListener('click', () => {
      if (el.hasAttribute('data-close-mobile')) closeMobileNav();
      openCmdPalette();
    });
  });

  document.querySelectorAll('[data-close-cmd]').forEach((el) => {
    el.addEventListener('click', closeCmdPalette);
  });

  const cmdOverlay = document.getElementById('cmdOverlay');
  if (cmdOverlay) {
    cmdOverlay.addEventListener('click', (e) => {
      if (e.target === cmdOverlay) closeCmdPalette();
    });
  }

  const cmdSearchInput = document.getElementById('cmdSearchInput');
  if (cmdSearchInput) {
    cmdSearchInput.addEventListener('input', () => {
      filterCmdList(cmdSearchInput.value);
    });
  }

  document.querySelectorAll('[data-toggle-theme]').forEach((el) => {
    el.addEventListener('click', () => {
      toggleTheme();
      if (el.hasAttribute('data-close-cmd')) closeCmdPalette();
    });
  });

  document.querySelectorAll('[data-drive-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      if (el.hasAttribute('data-close-mobile')) closeMobileNav();
      if (el.hasAttribute('data-close-cmd')) closeCmdPalette();
      openDriveModal(
        el.getAttribute('data-drive-modal'),
        el.getAttribute('data-drive-title') || 'Document Viewer'
      );
    });
  });

  document.querySelectorAll('[data-close-drive]').forEach((el) => {
    el.addEventListener('click', closeDriveModal);
  });

  const driveModal = document.getElementById('driveModal');
  if (driveModal) {
    driveModal.addEventListener('click', (e) => {
      if (e.target === driveModal) closeDriveModal();
    });
  }

  document.querySelectorAll('[data-copy-contact]').forEach((el) => {
    el.addEventListener('click', () => {
      copyContact();
      if (el.hasAttribute('data-close-cmd')) closeCmdPalette();
    });
  });

  document.querySelectorAll('[data-band]').forEach((el) => {
    el.addEventListener('click', () => {
      setBand(el.getAttribute('data-band'), el);
    });
  });

  const runCryptoBtn = document.getElementById('runCryptoBtn');
  if (runCryptoBtn) {
    runCryptoBtn.addEventListener('click', runCryptoVerification);
  }

  document.querySelectorAll('[data-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      filterCategory(el.getAttribute('data-filter'), el);
    });
  });

  document.querySelectorAll('[data-console-cmd]').forEach((el) => {
    el.addEventListener('click', () => {
      runConsoleCmd(el.getAttribute('data-console-cmd'));
    });
  });

  const consoleForm = document.getElementById('consoleForm');
  if (consoleForm) {
    consoleForm.addEventListener('submit', handleConsoleInput);
  }

  document.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      jumpTo(el.getAttribute('data-jump'));
    });
  });

  document.querySelectorAll('[data-nav-href]').forEach((el) => {
    el.addEventListener('click', () => {
      window.location.href = el.getAttribute('data-nav-href');
    });
  });

  const creatureRunner = document.getElementById('creatureRunner');
  if (creatureRunner) {
    creatureRunner.addEventListener('click', handleCreatureClick);
  }

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmdPalette();
    }
    if (e.key === 'Escape') {
      closeMobileNav();
      closeCmdPalette();
      closeDriveModal();
    }
  });

  // Initial creature appearance 1.5s after load
  setTimeout(() => {
    triggerCreatureRun();
  }, 1500);
})();
