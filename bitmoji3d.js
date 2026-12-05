import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

(function initFullBodyBitmoji() {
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
    console.warn('WebGL unavailable for 3D Bitmoji:', err);
    stage.classList.add('bitmoji-fallback');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  canvasWrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 1.55, 6.2);
  camera.lookAt(0, 1.42, 0);

  // Studio 3-point lighting matching portfolio palette
  const hemiLight = new THREE.HemisphereLight(0xfff1e0, 0x191224, 1.15);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffdca8, 2.1);
  keyLight.position.set(2.8, 4.2, 4.5);
  scene.add(keyLight);

  const warmRim = new THREE.PointLight(0xff6b35, 3.2, 14);
  warmRim.position.set(-2.6, 2.5, -1.8);
  scene.add(warmRim);

  const coolRim = new THREE.PointLight(0x5b6cff, 3.4, 14);
  coolRim.position.set(2.8, 2.8, -2.2);
  scene.add(coolRim);

  const fillLight = new THREE.DirectionalLight(0xffffff, 0.65);
  fillLight.position.set(-2.5, 1.2, 3.4);
  scene.add(fillLight);

  // Soft ground shadow disc
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const sgrad = sctx.createRadialGradient(128, 128, 12, 128, 128, 120);
  sgrad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  sgrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  sgrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sctx.fillStyle = sgrad;
  sctx.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 2.1),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.01;
  scene.add(shadowDisc);

  // Dynamic Face Skin Texture (warm skin + neat mustache + light stubble + blush)
  function createFaceTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#bc7852';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle cheek warmth
    const leftCheek = ctx.createRadialGradient(178, 286, 6, 178, 286, 56);
    leftCheek.addColorStop(0, 'rgba(218, 110, 88, 0.28)');
    leftCheek.addColorStop(1, 'rgba(218, 110, 88, 0)');
    ctx.fillStyle = leftCheek;
    ctx.fillRect(100, 220, 150, 140);

    const rightCheek = ctx.createRadialGradient(334, 286, 6, 334, 286, 56);
    rightCheek.addColorStop(0, 'rgba(218, 110, 88, 0.28)');
    rightCheek.addColorStop(1, 'rgba(218, 110, 88, 0)');
    ctx.fillStyle = rightCheek;
    ctx.fillRect(260, 220, 150, 140);

    // Light jawline stubble shadow (no flat painted mustache - sculpted in 3D!)
    const jawGrad = ctx.createLinearGradient(0, 310, 0, 460);
    jawGrad.addColorStop(0, 'rgba(28, 18, 14, 0)');
    jawGrad.addColorStop(0.45, 'rgba(28, 18, 14, 0.22)');
    jawGrad.addColorStop(1, 'rgba(28, 18, 14, 0.34)');
    ctx.fillStyle = jawGrad;
    ctx.beginPath();
    ctx.ellipse(256, 385, 136, 98, 0, 0, Math.PI);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Materials
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xc17c56,
    roughness: 0.48,
    metalness: 0.02,
  });
  const headSkinMat = new THREE.MeshStandardMaterial({
    map: createFaceTexture(),
    roughness: 0.46,
    metalness: 0.02,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x16161b,
    roughness: 0.72,
    metalness: 0.05,
  });
  const suitMat = new THREE.MeshStandardMaterial({
    color: 0x20242e,
    roughness: 0.52,
    metalness: 0.08,
  });
  const trouserMat = new THREE.MeshStandardMaterial({
    color: 0x181b23,
    roughness: 0.58,
    metalness: 0.06,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: 0xf4f5f8,
    roughness: 0.45,
  });
  const tieMat = new THREE.MeshStandardMaterial({
    color: 0x12141a,
    roughness: 0.34,
    metalness: 0.14,
  });
  const accentGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffa620,
    roughness: 0.3,
    metalness: 0.3,
    emissive: 0x4a2400,
    emissiveIntensity: 0.35,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: 0x101116,
    roughness: 0.28,
    metalness: 0.2,
  });
  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.14,
  });
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x3b2114,
    roughness: 0.18,
  });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x090707 });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const lipMat = new THREE.MeshStandardMaterial({
    color: 0x9b5346,
    roughness: 0.42,
  });
  const teethMat = new THREE.MeshStandardMaterial({
    color: 0xfafafa,
    roughness: 0.25,
  });

  // Character root (handles 360 user rotation + float)
  const characterRoot = new THREE.Group();
  scene.add(characterRoot);

  const bodyPivot = new THREE.Group();
  characterRoot.add(bodyPivot);

  // Legs & Shoes
  function createLeg(xOffset) {
    const legGroup = new THREE.Group();
    legGroup.position.set(xOffset, 0.92, 0);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.145, 0.56, 8, 18),
      trouserMat
    );
    thigh.position.y = -0.36;
    legGroup.add(thigh);

    const shoe = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.115, 0.16, 8, 16),
      shoeMat
    );
    shoe.rotation.x = Math.PI / 2;
    shoe.scale.set(1.02, 1.0, 0.68);
    shoe.position.set(0, -0.82, 0.08);
    legGroup.add(shoe);

    return legGroup;
  }

  const leftLeg = createLeg(-0.18);
  const rightLeg = createLeg(0.18);
  bodyPivot.add(leftLeg, rightLeg);

  // Torso (Suit jacket + white shirt + tie + amber pocket square)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 1.02;
  bodyPivot.add(torsoGroup);

  const jacket = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.36, 0.46, 12, 24),
    suitMat
  );
  jacket.scale.set(1.06, 1.0, 0.72);
  jacket.position.y = 0.26;
  torsoGroup.add(jacket);

  // Shirt V-front
  const shirt = new THREE.Mesh(
    new THREE.ConeGeometry(0.19, 0.48, 16),
    shirtMat
  );
  shirt.rotation.x = Math.PI;
  shirt.scale.set(1.0, 1.0, 0.42);
  shirt.position.set(0, 0.36, 0.21);
  torsoGroup.add(shirt);

  // Tie knot & blade
  const tieKnot = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 12, 12),
    tieMat
  );
  tieKnot.position.set(0, 0.53, 0.27);
  torsoGroup.add(tieKnot);

  const tieBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.075, 0.34, 0.03),
    tieMat
  );
  tieBlade.position.set(0, 0.34, 0.268);
  torsoGroup.add(tieBlade);

  // Pocket square accent
  const pocketSquare = new THREE.Mesh(
    new THREE.BoxGeometry(0.095, 0.045, 0.02),
    accentGoldMat
  );
  pocketSquare.position.set(0.18, 0.38, 0.245);
  pocketSquare.rotation.z = -0.18;
  torsoGroup.add(pocketSquare);

  // Suit lapels
  [-1, 1].forEach((side) => {
    const lapel = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.36, 0.045),
      suitMat
    );
    lapel.position.set(side * 0.125, 0.4, 0.24);
    lapel.rotation.z = side * 0.28;
    lapel.rotation.y = side * -0.18;
    torsoGroup.add(lapel);
  });

  // Neck
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.135, 0.22, 18),
    skinMat
  );
  neck.position.set(0, 0.65, 0.01);
  torsoGroup.add(neck);

  // Articulated Arms (Shoulder -> Upper Arm -> Elbow -> Forearm -> Hand + Thumb)
  function createArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.43, 0.52, 0);

    const upperArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.28, 8, 16),
      suitMat
    );
    upperArm.position.y = -0.16;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.34, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.095, 0.26, 8, 16),
      suitMat
    );
    forearm.position.y = -0.15;
    elbow.add(forearm);

    const cuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.05, 16),
      shirtMat
    );
    cuff.position.y = -0.29;
    elbow.add(cuff);

    const hand = new THREE.Group();
    hand.position.set(0, -0.36, 0.01);
    elbow.add(hand);

    const palm = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 14, 14),
      skinMat
    );
    palm.scale.set(0.95, 1.15, 0.72);
    hand.add(palm);

    const thumb = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.028, 0.055, 6, 10),
      skinMat
    );
    thumb.position.set(-side * 0.072, 0.025, 0.025);
    thumb.rotation.z = side * 0.7;
    hand.add(thumb);

    return { shoulder, elbow, hand };
  }

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  torsoGroup.add(leftArm.shoulder, rightArm.shoulder);

  // Interactive Props attached to hands (glowing holo-tablet & parcel)
  const holoTablet = new THREE.Group();
  const tabletBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.22, 0.024),
    new THREE.MeshStandardMaterial({
      color: 0x101824,
      emissive: 0x2563eb,
      emissiveIntensity: 0.55,
      roughness: 0.2,
    })
  );
  const tabletScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.18),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  tabletScreen.position.z = 0.014;
  holoTablet.add(tabletBody, tabletScreen);
  holoTablet.position.set(0.04, -0.02, 0.14);
  holoTablet.rotation.x = -0.7;
  holoTablet.visible = false;
  leftArm.hand.add(holoTablet);

  const parcelProp = new THREE.Group();
  const parcelBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.22, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xc58b52, roughness: 0.65 })
  );
  const parcelTape = new THREE.Mesh(
    new THREE.BoxGeometry(0.265, 0.045, 0.245),
    accentGoldMat
  );
  parcelProp.add(parcelBox, parcelTape);
  parcelProp.position.set(0.18, -0.04, 0.2);
  parcelProp.visible = false;
  leftArm.hand.add(parcelProp);

  // Head Group (tracks mouse cursor)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.78, 0.02);
  torsoGroup.add(headGroup);

  const headMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.49, 36, 32),
    headSkinMat
  );
  headMesh.scale.set(0.95, 1.07, 0.94);
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.position.y = 0.42;
  headGroup.add(headMesh);

  // Ears
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 14, 14),
      skinMat
    );
    ear.scale.set(0.55, 1.0, 0.7);
    ear.position.set(side * 0.46, 0.39, -0.01);
    headGroup.add(ear);
  });

  // Sculpted Nose
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 16, 16),
    skinMat
  );
  nose.scale.set(0.9, 1.1, 1.15);
  nose.position.set(0, 0.365, 0.465);
  headGroup.add(nose);

  // Sculpted 3D Mustache
  [-1, 1].forEach((side) => {
    const stache = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.021, 0.065, 6, 12),
      hairMat
    );
    stache.position.set(side * 0.048, 0.295, 0.455);
    stache.rotation.z = Math.PI / 2 + side * -0.22;
    stache.rotation.y = side * -0.2;
    headGroup.add(stache);
  });

  // Curly Black Hair Cluster (stylized 3D curls matching Arjun)
  const hairGroup = new THREE.Group();
  headGroup.add(hairGroup);
  const curlPositions = [
    [0, 0.9, 0.02, 0.21],
    [-0.18, 0.87, 0.14, 0.17],
    [0.18, 0.87, 0.14, 0.17],
    [-0.31, 0.79, 0.18, 0.14],
    [0.31, 0.79, 0.18, 0.14],
    [0, 0.84, 0.27, 0.16],
    [-0.14, 0.83, 0.28, 0.14],
    [0.14, 0.83, 0.28, 0.14],
    [-0.25, 0.77, 0.26, 0.12],
    [0.25, 0.77, 0.26, 0.12],
    [-0.38, 0.67, 0.12, 0.14],
    [0.38, 0.67, 0.12, 0.14],
    [-0.41, 0.56, 0.03, 0.12],
    [0.41, 0.56, 0.03, 0.12],
    // Back & crown curls
    [0, 0.86, -0.18, 0.2],
    [-0.2, 0.81, -0.18, 0.18],
    [0.2, 0.81, -0.18, 0.18],
    [0, 0.68, -0.34, 0.2],
    [-0.22, 0.64, -0.29, 0.17],
    [0.22, 0.64, -0.29, 0.17],
    [0, 0.49, -0.39, 0.18],
    [-0.22, 0.48, -0.33, 0.15],
    [0.22, 0.48, -0.33, 0.15],
    [-0.36, 0.58, -0.16, 0.15],
    [0.36, 0.58, -0.16, 0.15],
  ];
  curlPositions.forEach(([x, y, z, r]) => {
    const curl = new THREE.Mesh(
      new THREE.SphereGeometry(r, 14, 14),
      hairMat
    );
    curl.position.set(x, y, z);
    hairGroup.add(curl);
  });

  // Expressive Eyes with cursor-tracking pupils & catchlights
  function createEye(xOffset) {
    const eyeSocket = new THREE.Group();
    eyeSocket.position.set(xOffset, 0.48, 0.395);

    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(0.088, 20, 20),
      scleraMat
    );
    sclera.scale.set(1.02, 0.92, 0.65);
    eyeSocket.add(sclera);

    const pupilGroup = new THREE.Group();
    pupilGroup.position.z = 0.044;
    eyeSocket.add(pupilGroup);

    const iris = new THREE.Mesh(
      new THREE.SphereGeometry(0.046, 16, 16),
      irisMat
    );
    iris.scale.set(1, 1, 0.45);
    pupilGroup.add(iris);

    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 14, 14),
      pupilMat
    );
    pupil.scale.set(1, 1, 0.5);
    pupil.position.z = 0.011;
    pupilGroup.add(pupil);

    const sparkle = new THREE.Mesh(
      new THREE.SphereGeometry(0.011, 10, 10),
      catchlightMat
    );
    sparkle.position.set(0.015, 0.016, 0.02);
    pupilGroup.add(sparkle);

    return { eyeSocket, pupilGroup };
  }

  const leftEye = createEye(-0.155);
  const rightEye = createEye(0.155);
  headGroup.add(leftEye.eyeSocket, rightEye.eyeSocket);

  // Articulated 3D Eyebrows
  function createBrow(xOffset) {
    const brow = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.022, 0.11, 6, 12),
      hairMat
    );
    brow.rotation.z = Math.PI / 2;
    brow.position.set(xOffset, 0.605, 0.42);
    return brow;
  }
  const leftBrow = createBrow(-0.16);
  const rightBrow = createBrow(0.16);
  headGroup.add(leftBrow, rightBrow);

  // Dynamic Mouth Group (smile curve + open happy/talk interior)
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, 0.222, 0.448);
  headGroup.add(mouthGroup);

  const smileMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.075, 0.018, 10, 20, Math.PI * 0.82),
    lipMat
  );
  smileMesh.rotation.z = Math.PI + Math.PI * 0.09;
  smileMesh.position.y = 0.03;
  mouthGroup.add(smileMesh);

  const openMouthMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0x3b1514 })
  );
  openMouthMesh.scale.set(1.25, 0.82, 0.45);
  openMouthMesh.visible = false;
  mouthGroup.add(openMouthMesh);

  const teethMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.025, 0.03),
    teethMat
  );
  teethMesh.position.set(0, 0.018, 0.014);
  teethMesh.visible = false;
  mouthGroup.add(teethMesh);

  // Interactive State
  let targetYaw = -0.18;
  let currentYaw = -0.18;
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

  let currentPose = 'wave';
  let currentExpression = 'happy';
  let poseTimer = 0;
  let jumpBoost = 0;
  let blinkTimer = 3.2;
  let isBlinking = false;
  let isMinimized = false;
  let bubbleTimeout = null;
  let clickIndex = 0;

  const AMBIENT_MESSAGES = [
    { text: 'Hai! 👋', pose: 'wave', expr: 'hai' },
    { text: 'How you feel today? 😊', pose: 'idle', expr: 'happy' },
    { text: 'Drag me to spin 360°! 🔄', pose: 'showcase', expr: 'excited' },
    { text: 'Open for IT & Ops roles in UAE!', pose: 'thumbsup', expr: 'happy' },
  ];

  function showBubble(message, duration = 4200) {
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

    holoTablet.visible = currentPose === 'triage';
    parcelProp.visible = currentPose === 'logistics';

    if (options.faceForward) {
      // Snap smoothly toward nearest front-facing multiple of 2π
      const twoPi = Math.PI * 2;
      targetYaw = Math.round(currentYaw / twoPi) * twoPi - 0.16;
      targetPitch = 0;
    }
    if (options.jump) {
      jumpBoost = 0.24;
    }
    if (message) {
      showBubble(message, options.bubbleMs || 4400);
    }
  }

  window.bitmojiCompanion = {
    react: setPoseAndExpression,
    say: showBubble,
  };

  // Resize handler
  function resizeRenderer() {
    const w = canvasWrap.clientWidth || 280;
    const h = canvasWrap.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resizeRenderer();
  window.addEventListener('resize', resizeRenderer);

  // Mouse pointer tracking across entire viewport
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

  // Drag to rotate 360° + click for greetings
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

  // Control pill actions
  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      targetYaw += Math.PI * 2;
      setPoseAndExpression('celebrate', 'excited', 'Wheee! Full 360° spin 🔄', {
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
      const twoPi = Math.PI * 2;
      targetYaw = Math.round(currentYaw / twoPi) * twoPi - 0.16;
      targetPitch = 0;
      setPoseAndExpression('idle', 'happy', 'Back to ready stance! ✨');
    });
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isMinimized = !isMinimized;
      stage.classList.toggle('is-minimized', isMinimized);
      toggleBtn.setAttribute('aria-expanded', String(!isMinimized));
      toggleBtn.textContent = isMinimized ? '🤖 Show Buddy' : '—';
      if (!isMinimized) {
        window.setTimeout(resizeRenderer, 40);
        showBubble('Hai! I’m back 👋', 3200);
      }
    });
  }

  // Initial greeting & gentle periodic ambient messages
  window.setTimeout(() => {
    setPoseAndExpression('wave', 'hai', 'Hai! 👋 Move mouse or drag me!', {
      duration: 4.0,
      bubbleMs: 5000,
    });
  }, 900);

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
        holoTablet.visible = false;
        parcelProp.visible = false;
      }
    }

    // Apply rotational inertia when released after spin
    if (!isDragging && Math.abs(yawVelocity) > 0.0005) {
      targetYaw += yawVelocity;
      yawVelocity *= 0.92;
    }

    currentYaw = lerp(currentYaw, targetYaw, 0.12);
    currentPitch = lerp(currentPitch, targetPitch, 0.12);

    characterRoot.rotation.y = currentYaw;
    characterRoot.rotation.x = currentPitch;

    // Subtle hover/jump float
    jumpBoost = Math.max(0, jumpBoost - dt * 0.85);
    const jumpArc = Math.sin((jumpBoost / 0.24) * Math.PI) * 0.22;
    const idleBob = prefersReducedMotion ? 0 : Math.sin(t * 2.1) * 0.032;
    bodyPivot.position.y = idleBob + jumpArc;

    // Head & Eye cursor tracking
    headLookX = lerp(headLookX, pointerNdcX * 0.48, 0.1);
    headLookY = lerp(headLookY, pointerNdcY * 0.26, 0.1);

    let headTiltZ = 0;
    if (currentPose === 'wave') headTiltZ = 0.09;
    else if (currentPose === 'impressed') headTiltZ = -0.1;

    headGroup.rotation.y = headLookX * 0.72;
    headGroup.rotation.x = headLookY * 0.65;
    headGroup.rotation.z = lerp(headGroup.rotation.z, headTiltZ, 0.1);

    const pupilX = Math.max(-0.024, Math.min(0.024, pointerNdcX * 0.026));
    const pupilY = Math.max(-0.018, Math.min(0.018, -pointerNdcY * 0.02));
    leftEye.pupilGroup.position.x = lerp(leftEye.pupilGroup.position.x, pupilX, 0.2);
    leftEye.pupilGroup.position.y = lerp(leftEye.pupilGroup.position.y, pupilY, 0.2);
    rightEye.pupilGroup.position.x = lerp(rightEye.pupilGroup.position.x, pupilX, 0.2);
    rightEye.pupilGroup.position.y = lerp(rightEye.pupilGroup.position.y, pupilY, 0.2);

    // Natural eye blink
    blinkTimer -= dt;
    if (blinkTimer <= 0 && !isBlinking) {
      isBlinking = true;
      blinkTimer = 3.2 + Math.random() * 2.8;
    }
    const targetEyeScaleY =
      currentExpression === 'wink' ? 0.15 : isBlinking ? 0.1 : 1;
    const leftEyeTargetY = isBlinking ? 0.1 : 1;
    leftEye.eyeSocket.scale.y = lerp(leftEye.eyeSocket.scale.y, leftEyeTargetY, 0.45);
    rightEye.eyeSocket.scale.y = lerp(rightEye.eyeSocket.scale.y, targetEyeScaleY, 0.45);
    if (isBlinking && leftEye.eyeSocket.scale.y < 0.22) {
      isBlinking = false;
    }

    // Facial expressions (eyebrows + mouth)
    let browLiftL = 0;
    let browLiftR = 0;
    let browTilt = 0;
    if (currentExpression === 'excited' || currentExpression === 'hai') {
      browLiftL = 0.032;
      browLiftR = 0.032;
    } else if (currentExpression === 'impressed') {
      browLiftL = 0.04;
      browLiftR = 0.01;
      browTilt = 0.12;
    } else if (currentExpression === 'focused') {
      browLiftL = -0.012;
      browLiftR = -0.012;
      browTilt = -0.14;
    }

    leftBrow.position.y = lerp(leftBrow.position.y, 0.605 + browLiftL, 0.16);
    rightBrow.position.y = lerp(rightBrow.position.y, 0.605 + browLiftR, 0.16);
    leftBrow.rotation.z = lerp(leftBrow.rotation.z, Math.PI / 2 - browTilt, 0.16);
    rightBrow.rotation.z = lerp(rightBrow.rotation.z, Math.PI / 2 + browTilt, 0.16);

    const isOpenMouth =
      currentExpression === 'excited' ||
      currentExpression === 'hai' ||
      currentExpression === 'impressed';
    openMouthMesh.visible = isOpenMouth;
    teethMesh.visible = currentExpression === 'excited' || currentExpression === 'hai';
    smileMesh.visible = !isOpenMouth;
    if (currentExpression === 'hai') {
      openMouthMesh.scale.y = 0.72 + Math.abs(Math.sin(t * 9)) * 0.35;
    } else {
      openMouthMesh.scale.y = 0.85;
    }
    smileMesh.scale.x = currentExpression === 'focused' ? 0.75 : 1.05;

    // Articulated Body Pose Targets (+Z outward for rightArm, -Z outward for leftArm)
    let lShX = 0.06,
      lShZ = -0.14,
      lElX = -0.18,
      lElZ = 0;
    let rShX = 0.06,
      rShZ = 0.14,
      rElX = -0.18,
      rElZ = 0;
    let torsoRotX = 0;

    if (currentPose === 'wave') {
      rShZ = 2.35;
      rShX = -0.22;
      rElX = -0.32;
      rElZ = Math.sin(t * 9.5) * 0.38;
      lShZ = -0.16;
    } else if (currentPose === 'triage') {
      lShX = -0.88;
      lShZ = -0.24;
      lElX = -0.78;
      rShX = -0.94;
      rShZ = 0.2;
      rElX = -0.68 + Math.sin(t * 10) * 0.12;
      torsoRotX = 0.06;
    } else if (currentPose === 'logistics') {
      lShX = -0.8;
      lShZ = -0.22;
      lElX = -0.85;
      rShX = -0.8;
      rShZ = 0.22;
      rElX = -0.85;
    } else if (currentPose === 'thumbsup' || currentPose === 'showcase') {
      rShX = -1.15;
      rShZ = 0.48;
      rElX = -0.58;
      lShZ = currentPose === 'showcase' ? -0.58 : -0.16;
      lShX = currentPose === 'showcase' ? -0.68 : 0.06;
    } else if (currentPose === 'celebrate') {
      lShZ = -2.35;
      rShZ = 2.35;
      lElX = -0.25;
      rElX = -0.25;
    } else if (currentPose === 'impressed') {
      rShX = -0.78;
      rShZ = 0.35;
      rElX = -0.85;
      torsoRotX = 0.07;
    } else {
      const sway = prefersReducedMotion ? 0 : Math.sin(t * 1.6) * 0.04;
      lShX = 0.06 + sway;
      rShX = 0.06 - sway;
    }

    leftArm.shoulder.rotation.x = lerp(leftArm.shoulder.rotation.x, lShX, 0.14);
    leftArm.shoulder.rotation.z = lerp(leftArm.shoulder.rotation.z, lShZ, 0.14);
    leftArm.elbow.rotation.x = lerp(leftArm.elbow.rotation.x, lElX, 0.14);
    leftArm.elbow.rotation.z = lerp(leftArm.elbow.rotation.z, lElZ, 0.14);

    rightArm.shoulder.rotation.x = lerp(rightArm.shoulder.rotation.x, rShX, 0.14);
    rightArm.shoulder.rotation.z = lerp(rightArm.shoulder.rotation.z, rShZ, 0.14);
    rightArm.elbow.rotation.x = lerp(rightArm.elbow.rotation.x, rElX, 0.14);
    rightArm.elbow.rotation.z = lerp(rightArm.elbow.rotation.z, rElZ, 0.14);

    torsoGroup.rotation.x = lerp(torsoGroup.rotation.x, torsoRotX, 0.12);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
