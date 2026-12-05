import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

(function initDogCompanion() {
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

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.warn('WebGL unavailable for 3D dog companion:', err);
    stage.classList.add('bitmoji-fallback');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  canvasWrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 30);
  camera.position.set(0, 1.08, 4.35);
  camera.lookAt(0, 0.78, 0);

  // Studio 3-point lighting matching portfolio palette
  const hemi = new THREE.HemisphereLight(0xfff1dc, 0x161422, 1.35);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffe7c8, 1.85);
  keyLight.position.set(2.2, 3.8, 4.5);
  scene.add(keyLight);

  const amberRim = new THREE.PointLight(0xff9b32, 2.8, 12);
  amberRim.position.set(-2.3, 2.2, -1.5);
  scene.add(amberRim);

  const blueRim = new THREE.PointLight(0x5f7aff, 2.4, 12);
  blueRim.position.set(2.4, 2.1, -1.6);
  scene.add(blueRim);

  const fillLight = new THREE.DirectionalLight(0xf6f8ff, 0.65);
  fillLight.position.set(-2.2, 1.2, 3.2);
  scene.add(fillLight);

  // Soft floor contact shadow
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  sg.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
  sg.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
  sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.75),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(shadowCanvas),
      transparent: true,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.01;
  scene.add(shadowDisc);

  // Shiba / Corgi Coat Materials
  const coatMat = new THREE.MeshStandardMaterial({
    color: 0xe68f2c,
    roughness: 0.64,
    metalness: 0.02,
  });
  const creamMat = new THREE.MeshStandardMaterial({
    color: 0xfaf0df,
    roughness: 0.68,
    metalness: 0.01,
  });
  const innerEarMat = new THREE.MeshStandardMaterial({
    color: 0xf48b9c,
    roughness: 0.52,
  });
  const noseMat = new THREE.MeshStandardMaterial({
    color: 0x161416,
    roughness: 0.16,
    metalness: 0.12,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x140f0c,
    roughness: 0.1,
    metalness: 0.1,
  });
  const sparkleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const tongueMat = new THREE.MeshStandardMaterial({
    color: 0xf26f86,
    roughness: 0.36,
  });
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x1f283b,
    roughness: 0.44,
    metalness: 0.12,
  });
  const tagGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffa620,
    roughness: 0.22,
    metalness: 0.62,
  });
  const padMat = new THREE.MeshStandardMaterial({
    color: 0xcf847c,
    roughness: 0.6,
  });

  const dogRoot = new THREE.Group();
  scene.add(dogRoot);

  const bodyPivot = new THREE.Group();
  dogRoot.add(bodyPivot);

  // Torso (plump sitting pup body tilted warmly)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.44, -0.04);
  bodyPivot.add(torsoGroup);

  const trunk = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.28, 0.36, 12, 24),
    coatMat
  );
  trunk.scale.set(1.04, 1.0, 1.08);
  trunk.rotation.x = -0.34;
  trunk.position.set(0, 0.08, -0.02);
  torsoGroup.add(trunk);

  // Plush Cream Chest Ruff & Belly
  const belly = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 22, 18),
    creamMat
  );
  belly.scale.set(0.86, 1.16, 0.72);
  belly.rotation.x = -0.22;
  belly.position.set(0, 0.06, 0.14);
  torsoGroup.add(belly);

  const chestFluff = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 22, 18),
    creamMat
  );
  chestFluff.scale.set(0.95, 0.85, 0.72);
  chestFluff.position.set(0, 0.24, 0.19);
  torsoGroup.add(chestFluff);

  // Sleek Navy Collar + Gold Name Tag
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.235, 0.036, 12, 28),
    collarMat
  );
  collar.rotation.x = Math.PI / 2 - 0.18;
  collar.position.set(0, 0.36, 0.07);
  torsoGroup.add(collar);

  const collarTag = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.02, 18),
    tagGoldMat
  );
  collarTag.rotation.x = Math.PI / 2 - 0.2;
  collarTag.position.set(0, 0.295, 0.305);
  torsoGroup.add(collarTag);

  // Seated Hind Haunches & Hind Paws
  function createHindLeg(side) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.25, -0.14, -0.1);

    const thigh = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 18, 16),
      coatMat
    );
    thigh.scale.set(0.78, 1.12, 1.24);
    thigh.rotation.x = 0.35;
    leg.add(thigh);

    const hindPaw = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.072, 0.11, 8, 14),
      creamMat
    );
    hindPaw.rotation.x = Math.PI / 2;
    hindPaw.scale.set(1.05, 1.0, 0.72);
    hindPaw.position.set(side * 0.02, -0.22, 0.19);
    leg.add(hindPaw);

    return leg;
  }
  const hindLeft = createHindLeg(-1);
  const hindRight = createHindLeg(1);
  torsoGroup.add(hindLeft, hindRight);

  // Articulated Front Legs + Cream Paws (for waving & play bow!)
  function createFrontLeg(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.185, 0.22, 0.17);

    const upperLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.078, 0.28, 10, 16),
      coatMat
    );
    upperLeg.position.y = -0.18;
    shoulder.add(upperLeg);

    const sock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.074, 0.068, 0.15, 16),
      creamMat
    );
    sock.position.y = -0.36;
    shoulder.add(sock);

    const paw = new THREE.Mesh(
      new THREE.SphereGeometry(0.084, 16, 14),
      creamMat
    );
    paw.scale.set(1.02, 0.68, 1.28);
    paw.position.set(0, -0.46, 0.04);
    shoulder.add(paw);

    // Subtle cute pink main paw pad underneath (visible when waving paw!)
    const mainPad = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 10),
      padMat
    );
    mainPad.scale.set(1.0, 0.35, 1.0);
    mainPad.position.set(0, -0.498, 0.035);
    shoulder.add(mainPad);

    return { shoulder, paw };
  }
  // Viewer left (-X) = dog's right paw; Viewer right (+X) = dog's left paw
  const frontRight = createFrontLeg(-1);
  const frontLeft = createFrontLeg(1);
  torsoGroup.add(frontRight.shoulder, frontLeft.shoulder);

  // Fluffy Curled Shiba Tail with Cream Tip
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, -0.14, -0.32);
  torsoGroup.add(tailPivot);

  const tailCurl = new THREE.Mesh(
    new THREE.TorusGeometry(0.185, 0.088, 14, 24, Math.PI * 1.22),
    coatMat
  );
  tailCurl.rotation.y = Math.PI / 2;
  tailCurl.rotation.z = -0.32;
  tailCurl.position.set(0, 0.18, -0.11);
  tailPivot.add(tailCurl);

  const tailTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.098, 14, 14),
    creamMat
  );
  tailTip.scale.set(0.95, 1.15, 1.05);
  tailTip.position.set(0, 0.33, -0.02);
  tailPivot.add(tailTip);

  // Interactive Props (Mini Laptop for IT Support, Tennis Ball + Parcel for Logistics)
  const pupLaptop = new THREE.Group();
  const lapBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.026, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x18202c, roughness: 0.35 })
  );
  const lapScreenGroup = new THREE.Group();
  lapScreenGroup.position.set(0, 0.013, -0.13);
  lapScreenGroup.rotation.x = -0.35;
  const lapLid = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.26, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x101824,
      emissive: 0x2563eb,
      emissiveIntensity: 0.45,
    })
  );
  lapLid.position.y = 0.13;
  const lapGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.2),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  lapGlow.position.set(0, 0.13, 0.012);
  lapScreenGroup.add(lapLid, lapGlow);
  pupLaptop.add(lapBase, lapScreenGroup);
  pupLaptop.position.set(0, 0.03, 0.55);
  pupLaptop.visible = false;
  dogRoot.add(pupLaptop);

  const pupParcel = new THREE.Group();
  const pBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.26, 0.3),
    new THREE.MeshStandardMaterial({ color: 0xc58b52, roughness: 0.66 })
  );
  const pTape = new THREE.Mesh(
    new THREE.BoxGeometry(0.345, 0.05, 0.305),
    tagGoldMat
  );
  const tennisBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 18, 16),
    new THREE.MeshStandardMaterial({ color: 0xa3e635, roughness: 0.72 })
  );
  tennisBall.position.set(0.24, -0.02, 0.06);
  pupParcel.add(pBox, pTape, tennisBall);
  pupParcel.position.set(-0.04, 0.14, 0.56);
  pupParcel.visible = false;
  dogRoot.add(pupParcel);

  // Expressive Head Group (Oversized Stylized Shiba Mascot Head)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.42, 0.08);
  torsoGroup.add(headGroup);

  const headSkull = new THREE.Mesh(
    new THREE.SphereGeometry(0.43, 32, 28),
    coatMat
  );
  headSkull.scale.set(1.06, 0.94, 0.96);
  headSkull.position.y = 0.3;
  headGroup.add(headSkull);

  // Chubby Cream Cheek Fluffs (Signature Cute Shiba Look!)
  [-1, 1].forEach((side) => {
    const cheek = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 22, 18),
      creamMat
    );
    cheek.scale.set(1.05, 0.88, 0.92);
    cheek.position.set(side * 0.22, 0.17, 0.15);
    headGroup.add(cheek);
  });

  // Cream Snout + Chin
  const muzzle = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 24, 20),
    creamMat
  );
  muzzle.scale.set(1.08, 0.82, 1.15);
  muzzle.position.set(0, 0.18, 0.34);
  headGroup.add(muzzle);

  // Boopable Glossy Button Nose
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.072, 18, 16),
    noseMat
  );
  nose.scale.set(1.18, 0.86, 0.95);
  nose.position.set(0, 0.245, 0.53);
  headGroup.add(nose);

  const noseShine = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 10, 10),
    sparkleMat
  );
  noseShine.position.set(-0.02, 0.268, 0.585);
  headGroup.add(noseShine);

  // Cute Smiling Muzzle Curves & Happy Panting Tongue
  [-1, 1].forEach((side) => {
    const lipArc = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.011, 8, 16, Math.PI * 0.9),
      noseMat
    );
    lipArc.rotation.z = Math.PI + side * 0.12;
    lipArc.position.set(side * 0.046, 0.168, 0.505);
    headGroup.add(lipArc);
  });

  const tongueGroup = new THREE.Group();
  tongueGroup.position.set(0, 0.135, 0.485);
  headGroup.add(tongueGroup);

  const tongue = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.048, 0.065, 8, 14),
    tongueMat
  );
  tongue.scale.set(1.0, 1.0, 0.45);
  tongue.rotation.x = 0.48;
  tongue.position.set(0, -0.025, 0.015);
  tongueGroup.add(tongue);

  // Iconic Cream Shiba Eyebrow Pips
  function createBrowPip(side) {
    const pip = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 14, 14),
      creamMat
    );
    pip.scale.set(1.15, 0.72, 0.65);
    pip.position.set(side * 0.145, 0.465, 0.345);
    pip.rotation.z = side * -0.22;
    return pip;
  }
  const leftBrowPip = createBrowPip(-1);
  const rightBrowPip = createBrowPip(1);
  headGroup.add(leftBrowPip, rightBrowPip);

  // Big Glossy Expressive Eyes with Dual Sparkles
  function createPupEye(xOffset) {
    const socket = new THREE.Group();
    socket.position.set(xOffset, 0.34, 0.375);

    const eyeBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 20, 20),
      eyeMat
    );
    eyeBall.scale.set(0.95, 1.02, 0.72);
    socket.add(eyeBall);

    const pupilTrack = new THREE.Group();
    pupilTrack.position.z = 0.036;
    socket.add(pupilTrack);

    const bigSpark = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 10, 10),
      sparkleMat
    );
    bigSpark.position.set(-0.02, 0.022, 0.015);
    pupilTrack.add(bigSpark);

    const miniSpark = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 8, 8),
      sparkleMat
    );
    miniSpark.position.set(0.018, -0.015, 0.016);
    pupilTrack.add(miniSpark);

    return { socket, pupilTrack };
  }
  const leftEye = createPupEye(-0.155);
  const rightEye = createPupEye(0.155);
  headGroup.add(leftEye.socket, rightEye.socket);

  // PerkedVelvet Triangular Ears (twitch independently!)
  function createEar(side) {
    const earPivot = new THREE.Group();
    earPivot.position.set(side * 0.27, 0.62, 0.02);
    earPivot.rotation.z = side * -0.34;
    earPivot.rotation.x = 0.14;

    const outerEar = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.34, 18),
      coatMat
    );
    outerEar.scale.set(1.0, 1.0, 0.54);
    outerEar.position.y = 0.14;
    earPivot.add(outerEar);

    const innerEar = new THREE.Mesh(
      new THREE.ConeGeometry(0.095, 0.24, 16),
      innerEarMat
    );
    innerEar.scale.set(1.0, 1.0, 0.42);
    innerEar.position.set(0, 0.125, 0.042);
    earPivot.add(innerEar);

    return earPivot;
  }
  const leftEar = createEar(-1);
  const rightEar = createEar(1);
  headGroup.add(leftEar, rightEar);

  // Interaction & State
  let targetYaw = -0.2;
  let currentYaw = -0.2;
  let targetPitch = 0;
  let currentPitch = 0;
  let yawVelocity = 0;
  let isDragging = false;
  let dragMoved = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  let pointerNdcX = 0;
  let pointerNdcY = 0;
  let headLookX = 0;
  let headLookY = 0;

  let currentPose = 'idle';
  let currentExpression = 'happy';
  let poseTimer = 0;
  let jumpBoost = 0;
  let blinkTimer = 3.0;
  let isBlinking = false;
  let isMinimized = false;
  let bubbleTimeout = null;
  let clickIndex = 0;

  const AMBIENT_MESSAGES = [
    { text: 'Woof! Hai! 🐾', pose: 'wave', expr: 'hai' },
    { text: 'How you feel today? 🐶', pose: 'idle', expr: 'happy' },
    { text: 'Drag me to spin 360°! 🔄', pose: 'showcase', expr: 'excited' },
    { text: 'Click me for a nose boop! 🦴', pose: 'thumbsup', expr: 'happy' },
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

  function setPoseAndExpression(pose, expr, message, options = {}) {
    currentPose = pose || 'idle';
    currentExpression = expr || 'happy';
    poseTimer = options.duration || 3.6;

    pupLaptop.visible = currentPose === 'triage' || currentPose === 'impressed';
    pupParcel.visible = currentPose === 'logistics';

    if (options.faceForward) {
      const twoPi = Math.PI * 2;
      targetYaw = Math.round(currentYaw / twoPi) * twoPi - 0.18;
      targetPitch = 0;
    }
    if (options.jump) {
      jumpBoost = 0.22;
    }
    if (message) {
      showBubble(message, options.bubbleMs || 4400);
    }
  }

  window.bitmojiCompanion = {
    react: setPoseAndExpression,
    say: showBubble,
  };

  function resizeRenderer() {
    const w = canvasWrap.clientWidth || 260;
    const h = canvasWrap.clientHeight || 380;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resizeRenderer();
  window.addEventListener('resize', resizeRenderer);

  window.addEventListener(
    'pointermove',
    (e) => {
      const rect = canvasWrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.35;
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

    const deltaYaw = dx * 0.015;
    targetYaw += deltaYaw;
    yawVelocity = deltaYaw;
    targetPitch = Math.max(-0.28, Math.min(0.28, targetPitch + dy * 0.005));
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
      targetYaw += Math.PI * 2;
      setPoseAndExpression('celebrate', 'excited', 'Zoomies 360° spin! 🔄🐾', {
        jump: true,
      });
    });
  }
  if (waveBtn) {
    waveBtn.addEventListener('click', () => {
      setPoseAndExpression('wave', 'hai', 'Hai! Shake paw? 🐾', {
        faceForward: true,
        jump: true,
      });
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const twoPi = Math.PI * 2;
      targetYaw = Math.round(currentYaw / twoPi) * twoPi - 0.18;
      targetPitch = 0;
      setPoseAndExpression('idle', 'happy', 'Good boy sitting ready! 🐶');
    });
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isMinimized = !isMinimized;
      stage.classList.toggle('is-minimized', isMinimized);
      toggleBtn.setAttribute('aria-expanded', String(!isMinimized));
      toggleBtn.textContent = isMinimized ? '🐶 Show Pup' : '—';
      if (!isMinimized) {
        window.setTimeout(resizeRenderer, 40);
        showBubble('Woof! I’m back 🐾', 3200);
      }
    });
  }

  // Initial playful bark greeting on load
  window.setTimeout(() => {
    showBubble('Woof! Hai! 🐾 Move mouse or drag me!', 6000);
  }, 180);

  if (!prefersReducedMotion) {
    window.setInterval(() => {
      if (isMinimized || isDragging || poseTimer > 0.2) return;
      if (bubbleEl && bubbleEl.classList.contains('is-visible')) return;
      const item = AMBIENT_MESSAGES[clickIndex % AMBIENT_MESSAGES.length];
      clickIndex += 1;
      setPoseAndExpression(item.pose, item.expr, item.text, { duration: 3.4 });
    }, 15000);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  let prevTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;
    const t = now * 0.001;

    if (poseTimer > 0) {
      poseTimer -= dt;
      if (poseTimer <= 0) {
        currentPose = 'idle';
        currentExpression = 'happy';
        pupLaptop.visible = false;
        pupParcel.visible = false;
      }
    }

    if (!isDragging && Math.abs(yawVelocity) > 0.0005) {
      targetYaw += yawVelocity;
      yawVelocity *= 0.92;
    }

    currentYaw = lerp(currentYaw, targetYaw, 0.12);
    currentPitch = lerp(currentPitch, targetPitch, 0.12);

    dogRoot.rotation.y = currentYaw;
    dogRoot.rotation.x = currentPitch;

    jumpBoost = Math.max(0, jumpBoost - dt * 0.85);
    const jumpArc = Math.sin((jumpBoost / 0.22) * Math.PI) * 0.22;
    const breathe = prefersReducedMotion ? 0 : Math.sin(t * 2.4) * 0.015;
    bodyPivot.position.y = breathe + jumpArc;

    // Cursor tracking + signature curious doggie head tilt!
    headLookX = lerp(headLookX, pointerNdcX * 0.42, 0.12);
    headLookY = lerp(headLookY, pointerNdcY * 0.24, 0.12);

    let extraTiltZ = pointerNdcX * -0.14;
    if (currentPose === 'wave') extraTiltZ = 0.2;
    else if (currentPose === 'impressed' || currentPose === 'triage') extraTiltZ = -0.22;

    headGroup.rotation.y = headLookX * 0.72;
    headGroup.rotation.x = headLookY * 0.55;
    headGroup.rotation.z = lerp(headGroup.rotation.z, extraTiltZ, 0.1);

    // Sparkle pupil tracking + natural blinking
    const px = Math.max(-0.014, Math.min(0.014, pointerNdcX * 0.018));
    const py = Math.max(-0.012, Math.min(0.012, -pointerNdcY * 0.014));
    leftEye.pupilTrack.position.x = lerp(leftEye.pupilTrack.position.x, px, 0.22);
    leftEye.pupilTrack.position.y = lerp(leftEye.pupilTrack.position.y, py, 0.22);
    rightEye.pupilTrack.position.x = lerp(rightEye.pupilTrack.position.x, px, 0.22);
    rightEye.pupilTrack.position.y = lerp(rightEye.pupilTrack.position.y, py, 0.22);

    blinkTimer -= dt;
    if (blinkTimer <= 0 && !isBlinking) {
      isBlinking = true;
      blinkTimer = 2.8 + Math.random() * 2.6;
    }
    const rightEyeTargetY =
      currentExpression === 'wink' ? 0.12 : isBlinking ? 0.1 : 1;
    const leftEyeTargetY = isBlinking ? 0.1 : 1;
    leftEye.socket.scale.y = lerp(leftEye.socket.scale.y, leftEyeTargetY, 0.45);
    rightEye.socket.scale.y = lerp(rightEye.socket.scale.y, rightEyeTargetY, 0.45);
    if (isBlinking && leftEye.socket.scale.y < 0.22) {
      isBlinking = false;
    }

    // Expressive Ear Twitches & Eyebrow Pips
    const excited =
      currentPose === 'wave' ||
      currentPose === 'celebrate' ||
      currentPose === 'logistics' ||
      currentExpression === 'excited' ||
      currentExpression === 'hai';

    const earPerk = excited ? 0.22 : currentExpression === 'focused' ? 0.35 : 0.14;
    const twitch = prefersReducedMotion ? 0 : Math.sin(t * 4.2) * 0.05;
    leftEar.rotation.x = lerp(leftEar.rotation.x, earPerk + twitch, 0.15);
    rightEar.rotation.x = lerp(rightEar.rotation.x, earPerk - twitch * 0.5, 0.15);

    const browLift = excited ? 0.024 : currentExpression === 'focused' ? -0.01 : 0;
    leftBrowPip.position.y = lerp(leftBrowPip.position.y, 0.465 + browLift, 0.18);
    rightBrowPip.position.y = lerp(rightBrowPip.position.y, 0.465 + browLift, 0.18);

    // Animated Panting Tongue
    const pantRate = excited ? 12 : 6;
    const tongueOut = currentExpression === 'focused' ? 0.35 : excited ? 1.15 : 0.82;
    tongueGroup.scale.y = lerp(
      tongueGroup.scale.y,
      tongueOut + (prefersReducedMotion ? 0 : Math.abs(Math.sin(t * pantRate)) * 0.18),
      0.2
    );

    // Tail Wag Speed!
    const wagSpeed = excited || isDragging ? 15 : 5.5;
    const wagAmp = excited || isDragging ? 0.48 : 0.24;
    tailPivot.rotation.z = prefersReducedMotion ? 0.1 : Math.sin(t * wagSpeed) * wagAmp;

    // Front Paw Choreography
    let rPawX = 0,
      rPawZ = 0,
      lPawX = 0,
      lPawZ = 0,
      torsoX = 0;

    if (currentPose === 'wave') {
      // Raise front right paw high & shake cheerfully!
      rPawX = -1.65;
      rPawZ = -0.35 + Math.sin(t * 10) * 0.28;
      torsoX = -0.08;
    } else if (currentPose === 'thumbsup' || currentPose === 'showcase') {
      rPawX = -1.35;
      rPawZ = -0.25;
      lPawX = currentPose === 'showcase' ? -0.8 : 0;
    } else if (currentPose === 'celebrate') {
      rPawX = -1.85;
      lPawX = -1.85;
      rPawZ = -0.28;
      lPawZ = 0.28;
    } else if (currentPose === 'triage' || currentPose === 'impressed') {
      // Playful lean forward over the glowing laptop!
      rPawX = -0.55 + Math.sin(t * 10) * 0.15;
      lPawX = -0.55 - Math.sin(t * 10) * 0.15;
      torsoX = 0.16;
    } else if (currentPose === 'logistics') {
      rPawX = -0.45;
      lPawX = -0.45;
      torsoX = 0.12;
      pupParcel.rotation.y = Math.sin(t * 3) * 0.15;
    }

    frontRight.shoulder.rotation.x = lerp(frontRight.shoulder.rotation.x, rPawX, 0.16);
    frontRight.shoulder.rotation.z = lerp(frontRight.shoulder.rotation.z, rPawZ, 0.16);
    frontLeft.shoulder.rotation.x = lerp(frontLeft.shoulder.rotation.x, lPawX, 0.16);
    frontLeft.shoulder.rotation.z = lerp(frontLeft.shoulder.rotation.z, lPawZ, 0.16);
    torsoGroup.rotation.x = lerp(torsoGroup.rotation.x, torsoX, 0.12);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
