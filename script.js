/**
 * NOEL 2026 — Supanova Interactive Engine (script.js)
 * - IntersectionObserver Scroll Entry Reveals (No scroll listeners)
 * - Floating Glass Mobile Overlay Menu
 * - Canvas 2D Snowfall & Celebration Confetti
 * - Web Audio API Music Box Carol Synthesizer & Chime SFX
 * - Real-time Christmas Countdown (Hero Badge + Full Timer)
 * - Magic Gift Box Unboxing & Fortune Blessing Cards
 * - Interactive Wish Tree with LocalStorage & Dynamic Ornaments
 * - Bespoke Holiday Card Live Customizer & Clipboard Copy
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initMobileMenu();
  initSnowfall();
  initCountdown();
  initAudioEngine();
  initGiftBox();
  initWishTree();
  initCardMaker();
});

/* ==========================================================================
   1. Scroll Entry Animations (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   2. Mobile Full-Screen Glass Overlay Menu
   ========================================================================== */
function initMobileMenu() {
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileMenuClose');
  const overlay = document.getElementById('mobileMenuOverlay');
  if (!openBtn || !closeBtn || !overlay) return;

  const links = overlay.querySelectorAll('a');

  function openMenu() {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  links.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   3. Canvas Snowfall System (Subtle, Atmospheric)
   ========================================================================== */
function initSnowfall() {
  const canvas = document.getElementById('snowCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakeCount = Math.floor(Math.min(width, 1440) / 14);
  const flakes = [];
  let mouseX = width / 2;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
  });

  for (let i = 0; i < flakeCount; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.8,
      alpha: Math.random() * 0.45 + 0.15,
      velY: Math.random() * 1.1 + 0.45,
      velX: (Math.random() - 0.5) * 0.45,
      swing: Math.random() * Math.PI * 2,
    });
  }

  function renderSnow() {
    ctx.clearRect(0, 0, width, height);
    const wind = ((mouseX - width / 2) / (width / 2)) * 0.4;

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.velY;
      f.swing += 0.015;
      f.x += f.velX + wind + Math.sin(f.swing) * 0.3;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2, false);
      ctx.fillStyle = `rgba(244, 245, 247, ${f.alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(renderSnow);
  }

  renderSnow();
}

/* ==========================================================================
   4. Celebration Confetti Effect (Champagne Gold & Ivory Palette)
   ========================================================================== */
const ConfettiSystem = (() => {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return { trigger: () => {} };
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  let particles = [];
  const colors = ['#d9a441', '#ecc474', '#f4f5f7', '#8c6a2b', '#b84a4e'];

  function trigger(originX, originY) {
    const x = originX || width / 2;
    const y = originY || height / 2;
    const count = 64;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 9 + 3.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 10,
        life: 1,
        decay: Math.random() * 0.015 + 0.01,
      });
    }

    if (particles.length <= count) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (particles.length === 0) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2;
      p.vx *= 0.98;
      p.rotation += p.rSpeed;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > height) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55);
      ctx.restore();
    }

    requestAnimationFrame(animateConfetti);
  }

  return { trigger };
})();

/* ==========================================================================
   5. Web Audio API Music Box Carol & Chime Engine
   ========================================================================== */
let audioEngine = null;

function initAudioEngine() {
  const bgmBtn = document.getElementById('bgmToggleBtn');
  const bgmIcon = document.getElementById('bgmIcon');
  const bgmLabel = bgmBtn ? bgmBtn.querySelector('.bgm-label') : null;
  if (!bgmBtn || !bgmIcon || !bgmLabel) return;

  let audioCtx = null;
  let isPlaying = false;
  let melodyTimeout = null;
  let currentNoteIdx = 0;

  const jingleBells = [
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [392.00, 0.25], [261.63, 0.35], [293.66, 0.15],
    [329.63, 0.8],
    [349.23, 0.25], [349.23, 0.25], [349.23, 0.35], [349.23, 0.15],
    [349.23, 0.25], [329.63, 0.25], [329.63, 0.25], [329.63, 0.25],
    [329.63, 0.25], [293.66, 0.25], [293.66, 0.25], [329.63, 0.25],
    [293.66, 0.5], [392.00, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [392.00, 0.25], [261.63, 0.35], [293.66, 0.15],
    [329.63, 0.8],
    [349.23, 0.25], [349.23, 0.25], [349.23, 0.35], [349.23, 0.15],
    [349.23, 0.25], [329.63, 0.25], [329.63, 0.25], [329.63, 0.25],
    [392.00, 0.25], [392.00, 0.25], [349.23, 0.25], [293.66, 0.25],
    [261.63, 0.9],
  ];

  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtxClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playNote(freq, duration) {
    if (!isPlaying) return;
    const ctx = getAudioContext();

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, ctx.currentTime);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration * 1.2);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(ctx.currentTime);
    osc2.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + duration * 1.3);
    osc2.stop(ctx.currentTime + duration * 1.3);

    currentNoteIdx = (currentNoteIdx + 1) % jingleBells.length;
    const nextNote = jingleBells[currentNoteIdx];
    melodyTimeout = setTimeout(() => {
      playNote(nextNote[0], nextNote[1]);
    }, duration * 1000 + 40);
  }

  function playBellChime() {
    const ctx = getAudioContext();
    const freqs = [784, 1046.5, 1318.5, 1568];
    freqs.forEach((freq, idx) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.75);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.75);
      }, idx * 70);
    });
  }

  function toggleBgm() {
    if (isPlaying) {
      isPlaying = false;
      clearTimeout(melodyTimeout);
      bgmBtn.classList.remove('playing');
      bgmIcon.setAttribute('icon', 'solar:volume-cross-linear');
      bgmLabel.textContent = '오르골 OFF';
    } else {
      isPlaying = true;
      getAudioContext();
      bgmBtn.classList.add('playing');
      bgmIcon.setAttribute('icon', 'solar:volume-loud-linear');
      bgmLabel.textContent = '오르골 ON';
      currentNoteIdx = 0;
      playNote(jingleBells[0][0], jingleBells[0][1]);
    }
  }

  bgmBtn.addEventListener('click', toggleBgm);

  audioEngine = {
    playBellChime,
    toggleBgm,
  };
}

/* ==========================================================================
   6. Real-time Christmas Countdown
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const msgEl = document.getElementById('countdownMessage');
  const heroBadgeEl = document.getElementById('heroDdayBadge');

  function update() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let target = new Date(currentYear, 11, 25, 0, 0, 0);

    if (now > new Date(currentYear, 11, 25, 23, 59, 59)) {
      target = new Date(currentYear + 1, 11, 25, 0, 0, 0);
    }

    if (now.getMonth() === 11 && now.getDate() === 25) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      if (heroBadgeEl) heroBadgeEl.textContent = 'D-DAY';
      msgEl.textContent = '기쁜 성탄절입니다. 평화와 온기가 가득한 하루 보내세요.';
      return;
    }

    const diff = target - now;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
    if (heroBadgeEl) heroBadgeEl.textContent = `D-${d}`;
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   7. Magic Gift Box & Blessing Cards
   ========================================================================== */
function initGiftBox() {
  const giftBox = document.getElementById('giftBox');
  const placeholder = document.getElementById('fortunePlaceholder');
  const fortuneCard = document.getElementById('fortuneCard');
  const fortuneTitle = document.getElementById('fortuneTitle');
  const fortuneText = document.getElementById('fortuneText');
  const fortuneItem = document.getElementById('fortuneItem');
  const btnReset = document.getElementById('btnResetGift');
  if (!giftBox || !fortuneCard) return;

  const fortunes = [
    {
      title: '따스한 온기와 평안',
      text: '올 한 해 애쓰신 당신에게 가장 포근한 성탄의 평화가 찾아옵니다. 소중한 분들과 미소가 이어지는 연말을 보내세요.',
      item: '시나몬 향 핫초콜릿과 마시멜로',
    },
    {
      title: '반가운 소식의 찾아옴',
      text: '기대하지 않았던 곳에서 기분 좋은 소식과 따뜻한 격려가 도착합니다. 마음을 활짝 열고 연말의 기쁨을 누려보세요.',
      item: '따뜻한 뱅쇼 한 잔',
    },
    {
      title: '결실로 이어지는 성실함',
      text: '올해 차곡차곡 쌓아 올린 노력의 씨앗이 다가오는 새해에 단단한 열매로 맺힙니다. 스스로의 걸음을 믿고 나아가세요.',
      item: '만년필과 새해 첫 다이어리',
    },
    {
      title: '고요한 쉼과 회복',
      text: '복잡했던 마음의 짐들이 겨울 눈처럼 잔잔히 가라앉습니다. 이번 성탄절에는 오롯이 나 자신을 위한 깊은 휴식을 선물하세요.',
      item: '우디 향 캔들과 캐시미어 담요',
    },
    {
      title: '소중한 인연의 축복',
      text: '오래도록 기억에 남을 진심 어린 대화가 당신의 겨울을 채웁니다. 고마운 분들께 짧은 안부 인사를 먼저 건네보세요.',
      item: '정성껏 적은 손글씨 성탄 엽서',
    },
    {
      title: '새로운 시작을 여는 용기',
      text: '준비해 오던 일이나 마음에 품었던 계획을 시작하기에 가장 좋은 시기가 다가옵니다. 차분한 자신감으로 첫 발을 내딛어 보세요.',
      item: '황금빛 베들레헴 별 오너먼트',
    },
  ];

  function openGift() {
    if (giftBox.classList.contains('opened')) return;

    giftBox.classList.add('shake');
    if (audioEngine) audioEngine.playBellChime();

    setTimeout(() => {
      giftBox.classList.remove('shake');
      giftBox.classList.add('opened');

      const rect = giftBox.getBoundingClientRect();
      ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top + 30);

      const picked = fortunes[Math.floor(Math.random() * fortunes.length)];
      fortuneTitle.textContent = picked.title;
      fortuneText.textContent = `"${picked.text}"`;
      fortuneItem.textContent = picked.item;

      if (placeholder) placeholder.classList.add('hidden');
      fortuneCard.classList.remove('hidden');
    }, 520);
  }

  function resetGift() {
    giftBox.classList.remove('opened');
    fortuneCard.classList.add('hidden');
    if (placeholder) placeholder.classList.remove('hidden');
  }

  giftBox.addEventListener('click', openGift);
  giftBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGift();
    }
  });
  btnReset.addEventListener('click', resetGift);
}

/* ==========================================================================
   8. Interactive Wish Tree & Guestbook (LocalStorage)
   ========================================================================== */
function initWishTree() {
  const wishForm = document.getElementById('wishForm');
  const wishAuthorInput = document.getElementById('wishAuthor');
  const wishColorSelect = document.getElementById('wishColor');
  const wishMessageInput = document.getElementById('wishMessage');
  const wishListEl = document.getElementById('wishList');
  const wishCountEl = document.getElementById('wishCount');
  const btnClearWishes = document.getElementById('btnClearWishes');
  const treeStar = document.getElementById('treeStar');
  const treeDecorations = document.getElementById('treeDecorations');
  if (!wishForm || !wishListEl) return;

  const STORAGE_KEY = 'noel_wishes_2026_v2';

  const colorMap = {
    gold: '#d9a441',
    crimson: '#c25256',
    sage: '#4d9a73',
    ivory: '#e8e4da',
  };

  const defaultWishes = [
    {
      id: 1,
      author: '하윤서',
      color: 'gold',
      message: '올겨울 가족 모두 건강하고, 서로에게 따뜻한 말을 많이 건네는 성탄절이 되기를 바랍니다.',
      date: '11/28',
    },
    {
      id: 2,
      author: '박도현',
      color: 'sage',
      message: '한 해 동안 함께 고생한 팀원들 모두 평안한 연말 보내고 새해에도 좋은 일만 가득하길 응원합니다.',
      date: '11/28',
    },
    {
      id: 3,
      author: '이서진',
      color: 'crimson',
      message: '베들레헴의 별빛처럼 주변의 어려운 이웃들에게도 따뜻한 온기가 전해지는 겨울이 되었으면 좋겠습니다.',
      date: '11/28',
    },
  ];

  function getStoredWishes() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : defaultWishes;
    } catch {
      return defaultWishes;
    }
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch (e) {
      console.error(e);
    }
  }

  function renderTreeOrnaments(wishes) {
    treeDecorations.innerHTML = '';
    const anchors = [
      { top: '24%', left: '47%' },
      { top: '32%', left: '39%' },
      { top: '34%', left: '56%' },
      { top: '44%', left: '31%' },
      { top: '45%', left: '63%' },
      { top: '48%', left: '48%' },
      { top: '57%', left: '24%' },
      { top: '59%', left: '42%' },
      { top: '59%', left: '70%' },
      { top: '69%', left: '27%' },
      { top: '70%', left: '51%' },
      { top: '71%', left: '67%' },
      { top: '79%', left: '20%' },
      { top: '80%', left: '41%' },
      { top: '79%', left: '74%' },
    ];

    wishes.slice(0, anchors.length).forEach((w, idx) => {
      const orn = document.createElement('div');
      orn.className = 'ornament';
      const hex = colorMap[w.color] || colorMap.gold;
      orn.style.top = anchors[idx].top;
      orn.style.left = anchors[idx].left;
      orn.style.backgroundColor = hex;
      orn.style.color = hex;
      orn.style.animationDelay = `${(idx * 0.22).toFixed(2)}s`;
      orn.title = `${w.author}: ${w.message}`;
      treeDecorations.appendChild(orn);
    });
  }

  function renderList() {
    const wishes = getStoredWishes();
    wishCountEl.textContent = wishes.length;
    wishListEl.innerHTML = '';

    if (wishes.length === 0) {
      wishListEl.innerHTML =
        '<p style="text-align:center; color:#6c7382; padding:24px 0; font-size:0.9rem;">등록된 소원이 없습니다. 첫 번째 소원을 남겨보세요.</p>';
      renderTreeOrnaments([]);
      return;
    }

    wishes.forEach((w) => {
      const hex = colorMap[w.color] || colorMap.gold;
      const item = document.createElement('div');
      item.className = 'wish-item';
      item.innerHTML = `
        <div class="wish-item-header">
          <span class="wish-item-author">
            <span class="author-dot" style="background:${hex}"></span>
            ${escapeHTML(w.author)}
          </span>
          <span class="wish-item-date">${escapeHTML(w.date || '최근')}</span>
        </div>
        <div class="wish-item-body">${escapeHTML(w.message)}</div>
      `;
      wishListEl.appendChild(item);
    });

    renderTreeOrnaments(wishes);
  }

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = wishAuthorInput.value.trim();
    const color = wishColorSelect.value;
    const message = wishMessageInput.value.trim();
    if (!author || !message) return;

    const wishes = getStoredWishes();
    const now = new Date();
    const dateStr = `${now.getMonth() + 1}/${now.getDate()}`;

    wishes.unshift({
      id: Date.now(),
      author,
      color,
      message,
      date: dateStr,
    });

    saveWishes(wishes);
    renderList();

    wishMessageInput.value = '';
    showToast('트리에 소원이 걸렸습니다.');

    if (audioEngine) audioEngine.playBellChime();
    const rect = wishForm.getBoundingClientRect();
    ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top + 40);
  });

  btnClearWishes.addEventListener('click', () => {
    if (confirm('작성된 소원을 초기화하고 기본 목록으로 되돌리시겠습니까?')) {
      localStorage.removeItem(STORAGE_KEY);
      renderList();
      showToast('소원 목록이 초기화되었습니다.');
    }
  });

  treeStar.addEventListener('click', () => {
    if (audioEngine) audioEngine.playBellChime();
    const rect = treeStar.getBoundingClientRect();
    ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top + rect.height / 2);
    showToast('베들레헴의 별빛이 밝게 빛납니다.');
  });

  renderList();
}

/* ==========================================================================
   9. Bespoke Holiday Card Maker & Clipboard
   ========================================================================== */
function initCardMaker() {
  const senderInput = document.getElementById('cardSender');
  const receiverInput = document.getElementById('cardReceiver');
  const messageInput = document.getElementById('cardMessageInput');
  const themeBtns = document.querySelectorAll('.theme-chip');
  const cardPreview = document.getElementById('holidayCardPreview');

  const previewTo = document.getElementById('previewTo');
  const previewFrom = document.getElementById('previewFrom');
  const previewMsg = document.getElementById('previewMessage');

  const btnCopy = document.getElementById('btnCopyCard');
  const btnBell = document.getElementById('btnSoundJingle');
  if (!senderInput || !cardPreview) return;

  function updatePreview() {
    previewTo.textContent = receiverInput.value || '소중한 분께';
    previewFrom.textContent = senderInput.value || '마음을 담아 드림';
    previewMsg.textContent = messageInput.value || '평화롭고 따뜻한 성탄절 보내시길 바랍니다.';
  }

  senderInput.addEventListener('input', updatePreview);
  receiverInput.addEventListener('input', updatePreview);
  messageInput.addEventListener('input', updatePreview);

  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      themeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.getAttribute('data-theme');
      cardPreview.className = `bezel-inner holiday-card ${theme}`;
    });
  });

  btnCopy.addEventListener('click', async () => {
    const textToCopy = `[Merry Christmas & Happy New Year]
To. ${previewTo.textContent}

${previewMsg.textContent}

From. ${previewFrom.textContent}`;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast('성탄 축하 인사말이 클립보드에 복사되었습니다.');
      if (audioEngine) audioEngine.playBellChime();
    } catch {
      showToast('복사에 실패했습니다. 텍스트를 직접 복사해 주세요.');
    }
  });

  btnBell.addEventListener('click', () => {
    if (audioEngine) audioEngine.playBellChime();
    const rect = btnBell.getBoundingClientRect();
    ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top);
  });
}

/* ==========================================================================
   Helper Utilities
   ========================================================================== */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
