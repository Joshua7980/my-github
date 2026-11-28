/**
 * Christmas One-Page Website Interactive Engine (script.js)
 * Features:
 *  1. Canvas Snowfall Particle System (Depth & Wind)
 *  2. Canvas Celebration Confetti
 *  3. Web Audio API Music Box / Chiptune Synthesizer (Zero-dependency BGM & Bell SFX)
 *  4. Real-time Christmas Countdown (Auto Year Rollover)
 *  5. Magic Gift Box Unboxing & Fortune Cards
 *  6. Interactive Wish Tree with LocalStorage & Dynamic Ornaments
 *  7. Holiday Card Live Customizer & Clipboard Copy
 */

document.addEventListener('DOMContentLoaded', () => {
  initSnowfall();
  initCountdown();
  initAudioEngine();
  initGiftBox();
  initWishTree();
  initCardMaker();
});

/* ===================================================
   1. Canvas Snowfall System
   =================================================== */
function initSnowfall() {
  const canvas = document.getElementById('snowCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakeCount = Math.floor(Math.min(width, 1400) / 9);
  const flakes = [];
  let mouseX = width / 2;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
  });

  for (let i = 0; i < flakeCount; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3 + 1,
      density: Math.random() * flakeCount,
      alpha: Math.random() * 0.7 + 0.3,
      velY: Math.random() * 1.5 + 0.6,
      velX: (Math.random() - 0.5) * 0.8,
      swing: Math.random() * 2,
    });
  }

  function renderSnow() {
    ctx.clearRect(0, 0, width, height);

    // Wind influence from mouse
    const wind = (mouseX - width / 2) / (width / 2) * 0.6;

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];

      f.y += f.velY;
      f.x += f.velX + wind;
      f.swing += 0.02;
      f.x += Math.sin(f.swing) * 0.4;

      // Wrap around
      if (f.y > height) {
        f.y = -10;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      // Draw snowflake
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2, false);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.shadowBlur = f.radius > 2 ? 6 : 0;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
      ctx.fill();
    }

    requestAnimationFrame(renderSnow);
  }

  renderSnow();
}

/* ===================================================
   2. Celebration Confetti Effect
   =================================================== */
const ConfettiSystem = (() => {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  let particles = [];
  const colors = ['#f8b229', '#c41e3a', '#165b33', '#ffffff', '#00d4ff', '#ffcc00'];

  function trigger(originX, originY) {
    const x = originX || width / 2;
    const y = originY || height / 2;
    const count = 70;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 10 + 4;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 12,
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
      p.vy += 0.22; // Gravity
      p.vx *= 0.98; // Air drag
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
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    requestAnimationFrame(animateConfetti);
  }

  return { trigger };
})();

/* ===================================================
   3. Web Audio API Music Box & SFX Engine
   =================================================== */
let audioEngine = null;

function initAudioEngine() {
  const bgmBtn = document.getElementById('bgmToggleBtn');
  const bgmIcon = document.getElementById('bgmIcon');
  const btnText = bgmBtn.querySelector('.btn-text');
  let audioCtx = null;
  let isPlaying = false;
  let melodyTimeout = null;
  let currentNoteIdx = 0;

  // Jingle Bells Melody notes & durations: [Frequency(Hz), Duration(sec)]
  // C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88, C5=523.25, D5=587.33
  const jingleBells = [
    // Jin-gle bells, jin-gle bells, jin-gle all the way
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [392.00, 0.25], [261.63, 0.35], [293.66, 0.15],
    [329.63, 0.8],
    // Oh what fun it is to ride in a one-horse open sleigh
    [349.23, 0.25], [349.23, 0.25], [349.23, 0.35], [349.23, 0.15],
    [349.23, 0.25], [329.63, 0.25], [329.63, 0.25], [329.63, 0.25],
    [329.63, 0.25], [293.66, 0.25], [293.66, 0.25], [329.63, 0.25],
    [293.66, 0.5], [392.00, 0.5],
    // Jin-gle bells, jin-gle bells, jin-gle all the way
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [392.00, 0.25], [261.63, 0.35], [293.66, 0.15],
    [329.63, 0.8],
    // Oh what fun it is to ride in a one-horse open sleigh (ending)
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

  // Play a music box tone
  function playNote(freq, duration) {
    if (!isPlaying) return;
    const ctx = getAudioContext();

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, ctx.currentTime);

    // Harmonic for music box metallic sparkle
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, ctx.currentTime);

    // Gentle Bell Envelope (ADSR)
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 0.02);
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

  // Sound Effect: Jingle Bell / Star Ding
  function playBellChime() {
    const ctx = getAudioContext();
    const freqs = [784, 1046.5, 1318.5, 1568]; // G5, C6, E6, G6
    freqs.forEach((freq, idx) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
      }, idx * 70);
    });
  }

  function toggleBgm() {
    if (isPlaying) {
      isPlaying = false;
      clearTimeout(melodyTimeout);
      bgmBtn.classList.remove('playing');
      bgmIcon.className = 'fa-solid fa-volume-xmark';
      btnText.textContent = 'BGM OFF';
    } else {
      isPlaying = true;
      getAudioContext();
      bgmBtn.classList.add('playing');
      bgmIcon.className = 'fa-solid fa-volume-high';
      btnText.textContent = 'BGM ON';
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

/* ===================================================
   4. Real-time Christmas Countdown
   =================================================== */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const msgEl = document.getElementById('countdownMessage');

  function update() {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Target: Dec 25, 00:00:00 of current year
    let target = new Date(currentYear, 11, 25, 0, 0, 0);

    // If today is past Christmas Day (Dec 25 23:59:59), target next year's Christmas
    if (now > new Date(currentYear, 11, 25, 23, 59, 59)) {
      target = new Date(currentYear + 1, 11, 25, 0, 0, 0);
    }

    const diff = target - now;

    // Is it Christmas Day right now?
    if (now.getMonth() === 11 && now.getDate() === 25) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      msgEl.innerHTML = '🎅 <strong>MERRY CHRISTMAS!</strong> 오늘은 크리스마스입니다! 행복한 하루 보내세요! 🎄';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ===================================================
   5. Magic Gift Box & Fortune Cards
   =================================================== */
function initGiftBox() {
  const giftBox = document.getElementById('giftBox');
  const fortuneCard = document.getElementById('fortuneCard');
  const fortuneTitle = document.getElementById('fortuneTitle');
  const fortuneText = document.getElementById('fortuneText');
  const fortuneItem = document.getElementById('fortuneItem');
  const btnReset = document.getElementById('btnResetGift');

  const fortunes = [
    {
      title: '따스한 온기와 행복',
      text: '올 한 해 수고 많았던 당신에게 가장 따뜻하고 포근한 기적이 찾아옵니다. 사랑하는 사람들과 미소가 끊이지 않는 성탄절을 맞이하세요!',
      item: '달콤한 핫초콜릿과 마시멜로 ☕',
    },
    {
      title: '기쁨 넘치는 서프라이즈',
      text: '기대하지 않았던 곳에서 반가운 소식이나 깜짝 선물이 찾아올 예정입니다. 마음을 활짝 열고 기쁨을 만끽하세요!',
      item: '빨간 줄무늬 캔디 케인 🍭',
    },
    {
      title: '빛나는 지혜와 성공',
      text: '당신이 올 한 해 뿌려둔 성실함의 씨앗이 새해에 눈부신 꽃으로 피어납니다. 스스로를 믿고 한 걸음 더 나아가세요!',
      item: '트리 꼭대기의 황금 별 🌟',
    },
    {
      title: '마음의 평화와 휴식',
      text: '복잡했던 걱정들이 하얀 눈처럼 사르르 녹아내립니다. 이번 연말엔 오롯이 나 자신을 위한 여유와 휴식을 선물해보세요.',
      item: '포근하고 부드러운 수면 양말 🧦',
    },
    {
      title: '소중한 인연의 축복',
      text: '오랫동안 잊지 못할 따뜻한 대화와 진심 어린 위로가 당신의 마음을 가득 채울 것입니다. 감사한 분들께 안부를 전해보세요.',
      item: '손글씨 크리스마스 엽서 💌',
    },
    {
      title: '행운의 대박 찬스',
      text: '당신을 둘러싼 행운의 기운이 최고조에 달합니다! 준비하던 일이나 도전하고 싶었던 것이 있다면 자신감 있게 시작해보세요.',
      item: '반짝이는 크리스마스 스노우볼 🔮',
    },
  ];

  function openGift() {
    if (giftBox.classList.contains('opened')) return;

    giftBox.classList.add('shake');
    if (audioEngine) audioEngine.playBellChime();

    setTimeout(() => {
      giftBox.classList.remove('shake');
      giftBox.classList.add('opened');

      // Trigger Confetti right above the box
      const rect = giftBox.getBoundingClientRect();
      ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top + 30);

      // Random Fortune selection
      const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
      fortuneTitle.textContent = randomFortune.title;
      fortuneText.textContent = `"${randomFortune.text}"`;
      fortuneItem.textContent = randomFortune.item;

      fortuneCard.classList.remove('hidden');
    }, 600);
  }

  function resetGift() {
    giftBox.classList.remove('opened');
    fortuneCard.classList.add('hidden');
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

/* ===================================================
   6. Interactive Wish Tree & Guestbook (LocalStorage)
   =================================================== */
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

  const STORAGE_KEY = 'christmas_wishes_2026';

  // Preset initial default wishes if empty
  const defaultWishes = [
    {
      id: 1,
      author: '산타할아버지',
      color: 'red',
      message: '착한 마음을 가진 모든 사람들에게 평화와 기쁨이 가득하길! Ho Ho Ho! 🎅',
      date: '12/24',
    },
    {
      id: 2,
      author: '루돌프',
      color: 'gold',
      message: '올겨울 눈길 운전 모두 조심하시고 따뜻한 겨울 보내세요! 🦌',
      date: '12/25',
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
    const colorMap = {
      gold: '#f8b229',
      red: '#ff3b30',
      emerald: '#2ecc71',
      silver: '#e2e8f0',
    };

    // Predefined safe coordinate anchors inside the tree triangles
    const anchors = [
      { top: '22%', left: '46%' },
      { top: '30%', left: '38%' },
      { top: '32%', left: '56%' },
      { top: '42%', left: '30%' },
      { top: '44%', left: '64%' },
      { top: '46%', left: '48%' },
      { top: '56%', left: '22%' },
      { top: '58%', left: '42%' },
      { top: '58%', left: '72%' },
      { top: '68%', left: '26%' },
      { top: '69%', left: '52%' },
      { top: '70%', left: '68%' },
      { top: '78%', left: '18%' },
      { top: '79%', left: '40%' },
      { top: '78%', left: '76%' },
    ];

    wishes.slice(0, anchors.length).forEach((w, idx) => {
      const orn = document.createElement('div');
      orn.className = 'ornament';
      orn.style.top = anchors[idx].top;
      orn.style.left = anchors[idx].left;
      orn.style.backgroundColor = colorMap[w.color] || '#f8b229';
      orn.style.color = colorMap[w.color] || '#f8b229';
      orn.style.animationDelay = `${(idx * 0.25).toFixed(2)}s`;
      orn.title = `${w.author}: ${w.message}`;
      treeDecorations.appendChild(orn);
    });
  }

  function renderList() {
    const wishes = getStoredWishes();
    wishCountEl.textContent = wishes.length;
    wishListEl.innerHTML = '';

    if (wishes.length === 0) {
      wishListEl.innerHTML = '<p style="text-align:center; color:#94a3b8; padding:20px;">아직 등록된 소원이 없습니다. 첫 소원을 남겨보세요!</p>';
      renderTreeOrnaments([]);
      return;
    }

    wishes.forEach((w) => {
      const item = document.createElement('div');
      item.className = 'wish-item';
      item.innerHTML = `
        <div class="wish-item-header">
          <span class="wish-item-author">${escapeHTML(w.author)}</span>
          <span class="wish-item-date">${w.date || '최근'}</span>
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

    const newWish = {
      id: Date.now(),
      author,
      color,
      message,
      date: dateStr,
    };

    wishes.unshift(newWish);
    saveWishes(wishes);
    renderList();

    wishMessageInput.value = '';
    showToast('🎄 트리에 소원이 성공적으로 걸렸습니다!');

    if (audioEngine) audioEngine.playBellChime();
    const rect = wishForm.getBoundingClientRect();
    ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top);
  });

  btnClearWishes.addEventListener('click', () => {
    if (confirm('모든 소원을 지우고 초기화하시겠습니까?')) {
      localStorage.removeItem(STORAGE_KEY);
      renderList();
      showToast('소원 목록이 초기화되었습니다.');
    }
  });

  // Tree Top Star Interaction
  treeStar.addEventListener('click', () => {
    if (audioEngine) audioEngine.playBellChime();
    treeStar.style.transform = 'scale(1.4) rotate(45deg)';
    setTimeout(() => {
      treeStar.style.transform = '';
    }, 400);

    const rect = treeStar.getBoundingClientRect();
    ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top + rect.height / 2);
    showToast('⭐ 반짝이는 성탄의 별빛이 당신을 비춥니다!');
  });

  renderList();
}

/* ===================================================
   7. Holiday Card Customizer & Clipboard
   =================================================== */
function initCardMaker() {
  const senderInput = document.getElementById('cardSender');
  const receiverInput = document.getElementById('cardReceiver');
  const messageInput = document.getElementById('cardMessageInput');
  const themeBtns = document.querySelectorAll('.theme-btn');
  const cardPreview = document.getElementById('holidayCardPreview');

  const previewTo = document.getElementById('previewTo');
  const previewFrom = document.getElementById('previewFrom');
  const previewMsg = document.getElementById('previewMessage');

  const btnCopy = document.getElementById('btnCopyCard');
  const btnBell = document.getElementById('btnSoundJingle');

  // Real-time Text Binding
  function updatePreview() {
    previewTo.textContent = receiverInput.value || '소중한 분께';
    previewFrom.textContent = senderInput.value || '산타의 요정';
    previewMsg.textContent =
      messageInput.value || '따뜻하고 행복한 크리스마스 보내세요!';
  }

  senderInput.addEventListener('input', updatePreview);
  receiverInput.addEventListener('input', updatePreview);
  messageInput.addEventListener('input', updatePreview);

  // Theme Switching
  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      themeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const theme = btn.getAttribute('data-theme');
      cardPreview.className = `holiday-card ${theme}`;
    });
  });

  // Copy Card Text to Clipboard
  btnCopy.addEventListener('click', async () => {
    const textToCopy = `[🎄 Merry Christmas & Happy New Year 🎅]
To. ${previewTo.textContent}

${previewMsg.textContent}

From. ${previewFrom.textContent}
✨ 행복과 온기가 가득한 성탄절 되세요! ✨`;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        // Fallback for non-https/restricted environments
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast('💌 크리스마스 카드 메시지가 복사되었습니다!');
      if (audioEngine) audioEngine.playBellChime();
    } catch {
      showToast('복사에 실패했습니다. 직접 복사해주세요.');
    }
  });

  // Play Bell SFX button
  btnBell.addEventListener('click', () => {
    if (audioEngine) audioEngine.playBellChime();
    const rect = btnBell.getBoundingClientRect();
    ConfettiSystem.trigger(rect.left + rect.width / 2, rect.top);
  });
}

/* ===================================================
   Helper Utilities
   =================================================== */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
