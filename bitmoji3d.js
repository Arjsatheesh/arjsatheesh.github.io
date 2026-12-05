(function initPortraitCompanion() {
  const stage = document.getElementById('bitmoji-stage');
  const canvasWrap = document.getElementById('bitmoji-canvas-wrap');
  const bubbleEl = document.getElementById('bitmoji-bubble');
  const bubbleTextEl = document.getElementById('bitmoji-bubble-text');
  const toggleBtn = document.getElementById('bitmoji-toggle');
  const spinBtn = document.getElementById('bitmoji-spin-btn');
  const waveBtn = document.getElementById('bitmoji-wave-btn');
  const resetBtn = document.getElementById('bitmoji-reset-btn');
  if (!stage || !canvasWrap) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build crisp portrait stage DOM inside #bitmoji-canvas-wrap
  const shell = document.createElement('div');
  shell.className = 'bitmoji-avatar-shell';

  const glow = document.createElement('div');
  glow.className = 'bitmoji-avatar-glow';

  const floorShadow = document.createElement('div');
  floorShadow.className = 'bitmoji-floor-shadow';

  const img = document.createElement('img');
  img.className = 'bitmoji-avatar-img';
  img.src = 'arjun-full.png?v=20261205f';
  img.alt = 'Arjun Satheesh interactive character';
  img.draggable = false;

  const chip = document.createElement('div');
  chip.className = 'bitmoji-action-chip';

  shell.append(glow, floorShadow, img);
  canvasWrap.append(shell, chip);

  let targetYaw = -5;
  let currentYaw = -5;
  let targetPitch = 0;
  let currentPitch = 0;
  let yawVelocity = 0;
  let isDragging = false;
  let dragMoved = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  let pointerNdcX = 0;
  let pointerNdcY = 0;
  let currentPose = 'idle';
  let poseTimer = 0;
  let jumpBoost = 0;
  let isMinimized = false;
  let bubbleTimeout = null;
  let chipTimeout = null;
  let clickIndex = 0;

  const POSE_CHIPS = {
    wave: '👋 Saying Hai!',
    triage: '🛠️ IT Support Mode',
    logistics: '📦 Logistics Mode',
    showcase: '⚡ Viewing Project',
    thumbsup: '✅ Ready for UAE!',
    celebrate: '🔄 360° Spin!',
    impressed: '🖥️ Live CLI Demo',
  };

  const AMBIENT_MESSAGES = [
    { text: 'Hai! 👋', pose: 'wave', expr: 'hai' },
    { text: 'How you feel today? 😊', pose: 'idle', expr: 'happy' },
    { text: 'Drag me to rotate 360°! 🔄', pose: 'showcase', expr: 'excited' },
    { text: 'Open for IT & Ops roles in UAE!', pose: 'thumbsup', expr: 'happy' },
  ];

  function showBubble(message, duration = 4500) {
    if (!bubbleEl || !bubbleTextEl || isMinimized) return;
    bubbleTextEl.textContent = message;
    bubbleEl.classList.add('is-visible');
    if (bubbleTimeout) window.clearTimeout(bubbleTimeout);
    bubbleTimeout = window.setTimeout(() => {
      bubbleEl.classList.remove('is-visible');
    }, duration);
  }

  function showChip(label, duration = 3200) {
    if (!chip || isMinimized) return;
    if (!label) {
      chip.classList.remove('is-visible');
      return;
    }
    chip.textContent = label;
    chip.classList.add('is-visible');
    if (chipTimeout) window.clearTimeout(chipTimeout);
    chipTimeout = window.setTimeout(() => {
      chip.classList.remove('is-visible');
    }, duration);
  }

  function setPoseAndExpression(pose, expr, message, options = {}) {
    currentPose = pose || 'idle';
    poseTimer = options.duration || 3.4;

    if (options.faceForward) {
      targetYaw = Math.round(currentYaw / 360) * 360 - 5;
      targetPitch = 0;
    }
    if (options.jump) {
      jumpBoost = 1;
    }

    if (POSE_CHIPS[currentPose]) {
      showChip(POSE_CHIPS[currentPose], (options.duration || 3.2) * 1000);
    }

    // Accent aura tint per context
    if (currentPose === 'triage' || currentPose === 'impressed') {
      glow.style.background =
        'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(99, 102, 241, 0.16) 50%, transparent 74%)';
    } else if (currentPose === 'logistics') {
      glow.style.background =
        'radial-gradient(circle, rgba(251, 146, 60, 0.30) 0%, rgba(255, 166, 32, 0.15) 50%, transparent 74%)';
    } else {
      glow.style.background =
        'radial-gradient(circle, rgba(255, 166, 32, 0.24) 0%, rgba(99, 125, 255, 0.14) 48%, transparent 74%)';
    }

    if (message) {
      showBubble(message, options.bubbleMs || 4400);
    }
  }

  window.bitmojiCompanion = {
    react: setPoseAndExpression,
    say: showBubble,
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      const rect = canvasWrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.32;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.5, 240);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.5, 240);
      pointerNdcX = Math.max(-1, Math.min(1, dx));
      pointerNdcY = Math.max(-1, Math.min(1, dy));
    },
    { passive: true }
  );

  canvasWrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    yawVelocity = 0;
    canvasWrap.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;

    const deltaYaw = dx * 0.95;
    targetYaw += deltaYaw;
    yawVelocity = deltaYaw * 0.72;
    targetPitch = Math.max(-14, Math.min(14, targetPitch - dy * 0.25));
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove('is-dragging');
    if (!dragMoved) {
      const item = AMBIENT_MESSAGES[clickIndex % AMBIENT_MESSAGES.length];
      clickIndex += 1;
      setPoseAndExpression(item.pose, item.expr, item.text, {
        jump: true,
        faceForward: true,
      });
    }
  });

  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      targetYaw += 360;
      setPoseAndExpression('celebrate', 'excited', 'Full 360° spin 🔄', {
        jump: true,
      });
    });
  }
  if (waveBtn) {
    waveBtn.addEventListener('click', () => {
      setPoseAndExpression('wave', 'hai', 'Hai! How you feel? 👋', {
        faceForward: true,
        jump: true,
      });
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      targetYaw = Math.round(currentYaw / 360) * 360 - 5;
      targetPitch = 0;
      setPoseAndExpression('idle', 'happy', 'Back to ready stance! ✨');
    });
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isMinimized = !isMinimized;
      stage.classList.toggle('is-minimized', isMinimized);
      toggleBtn.setAttribute('aria-expanded', String(!isMinimized));
      toggleBtn.textContent = isMinimized ? '👤 Show Buddy' : '—';
      if (!isMinimized) {
        showBubble('Hai! I’m back 👋', 3200);
      }
    });
  }

  // Greet right away so visitor immediately notices interactive companion
  window.setTimeout(() => {
    showBubble('Hai! 👋 Move mouse or drag me!', 6500);
  }, 150);

  if (!prefersReducedMotion) {
    window.setInterval(() => {
      if (isMinimized || isDragging || poseTimer > 0.2) return;
      if (bubbleEl && bubbleEl.classList.contains('is-visible')) return;
      const item = AMBIENT_MESSAGES[clickIndex % AMBIENT_MESSAGES.length];
      clickIndex += 1;
      setPoseAndExpression(item.pose, item.expr, item.text, { duration: 3.4 });
    }, 16000);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  let prevTime = performance.now();
  let lookX = 0;
  let lookY = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;
    const t = now * 0.001;

    if (poseTimer > 0) {
      poseTimer -= dt;
      if (poseTimer <= 0) {
        currentPose = 'idle';
        glow.style.background =
          'radial-gradient(circle, rgba(255, 166, 32, 0.24) 0%, rgba(99, 125, 255, 0.14) 48%, transparent 74%)';
      }
    }

    if (!isDragging && Math.abs(yawVelocity) > 0.05) {
      targetYaw += yawVelocity;
      yawVelocity *= 0.92;
    }

    currentYaw = lerp(currentYaw, targetYaw, 0.14);
    currentPitch = lerp(currentPitch, targetPitch, 0.14);

    lookX = lerp(lookX, pointerNdcX, 0.12);
    lookY = lerp(lookY, pointerNdcY, 0.12);

    jumpBoost = Math.max(0, jumpBoost - dt * 2.2);
    const jumpY = Math.sin(jumpBoost * Math.PI) * -18;
    const idleFloatY = prefersReducedMotion ? 0 : Math.sin(t * 1.9) * 3.5;

    let poseTiltZ = 0;
    let poseScale = 1;
    if (currentPose === 'wave') {
      poseTiltZ = Math.sin(t * 10) * 3.2;
      poseScale = 1.03;
    } else if (currentPose === 'triage' || currentPose === 'impressed') {
      poseTiltZ = -2.2;
      poseScale = 1.02;
    } else if (currentPose === 'celebrate') {
      poseScale = 1.04;
    }

    const ry = currentYaw + lookX * 14;
    const rx = currentPitch + -lookY * 6;
    const tx = lookX * 6;
    const ty = idleFloatY + jumpY;

    shell.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${poseTiltZ.toFixed(2)}deg) scale(${poseScale})`;

    const shadowScale = 1 - Math.abs(jumpY) * 0.015;
    floorShadow.style.transform = `translateX(-50%) translateY(${-ty * 0.65}px) scale(${shadowScale.toFixed(3)})`;
  }

  requestAnimationFrame(animate);
})();
