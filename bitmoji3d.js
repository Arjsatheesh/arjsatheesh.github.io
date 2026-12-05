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
    console.warn('WebGL unavailable for 3D companion:', err);
    stage.classList.add('bitmoji-fallback');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  canvasWrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.set(0, 1.54, 6.7);
  camera.lookAt(0, 1.46, 0);

  // Studio 3-point portrait lighting
  const hemiLight = new THREE.HemisphereLight(0xfff1e0, 0x161422, 1.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffe6ca, 1.95);
  keyLight.position.set(2.2, 4.0, 5.2);
  scene.add(keyLight);

  const warmRim = new THREE.PointLight(0xff9b42, 2.6, 14);
  warmRim.position.set(-2.6, 2.5, -1.8);
  scene.add(warmRim);

  const coolRim = new THREE.PointLight(0x637dff, 2.4, 14);
  coolRim.position.set(2.6, 2.6, -1.9);
  scene.add(coolRim);

  const fillLight = new THREE.DirectionalLight(0xf6f8ff, 0.78);
  fillLight.position.set(-2.5, 1.4, 3.6);
  scene.add(fillLight);

  // Ground shadow disc
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const sgrad = sctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  sgrad.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
  sgrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.24)');
  sgrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sctx.fillStyle = sgrad;
  sctx.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 1.55),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.01;
  scene.add(shadowDisc);

  // Crisp High-Res Pinstripe Shirt Texture + Subtle Weave Bump
  function createStripedShirtTextures() {
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = 1024;
    colorCanvas.height = 1024;
    const ctx = colorCanvas.getContext('2d');

    ctx.fillStyle = '#e5e2dc';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle fabric thread texture
    for (let y = 0; y < 1024; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.03)';
      ctx.fillRect(0, y, 1024, 2);
    }

    // Refined thin vertical charcoal pinstripes matching uploaded photo
    for (let x = 0; x < 1024; x += 22) {
      ctx.fillStyle = '#343840';
      ctx.fillRect(x, 0, 5, 1024);
      ctx.fillStyle = 'rgba(52, 56, 64, 0.28)';
      ctx.fillRect(x + 6, 0, 2, 1024);
    }

    const colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.wrapS = THREE.RepeatWrapping;
    colorTex.wrapT = THREE.RepeatWrapping;
    colorTex.repeat.set(2.2, 1);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 512;
    bumpCanvas.height = 512;
    const bctx = bumpCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);
    for (let x = 0; x < 512; x += 11) {
      bctx.fillStyle = '#9a9a9a';
      bctx.fillRect(x, 0, 3, 512);
    }
    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(2.2, 1);

    return { colorTex, bumpTex };
  }

  // Painted Face Skin Texture (warm tonal depth, subtle stubble, natural contour)
  function createFaceTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#b9754d';
    ctx.fillRect(0, 0, 1024, 1024);

    // Warm nose/forehead center glow
    const midGlow = ctx.createRadialGradient(512, 470, 20, 512, 470, 180);
    midGlow.addColorStop(0, 'rgba(218, 152, 108, 0.34)');
    midGlow.addColorStop(1, 'rgba(218, 152, 108, 0)');
    ctx.fillStyle = midGlow;
    ctx.fillRect(300, 260, 424, 380);

    // Subtle healthy cheek warmth
    [405, 619].forEach((cx) => {
      const cheek = ctx.createRadialGradient(cx, 555, 8, cx, 555, 80);
      cheek.addColorStop(0, 'rgba(196, 94, 72, 0.22)');
      cheek.addColorStop(1, 'rgba(196, 94, 72, 0)');
      ctx.fillStyle = cheek;
      ctx.fillRect(cx - 90, 465, 180, 180);
    });

    // Soft upper eye-socket shading
    [438, 586].forEach((ex) => {
      const lid = ctx.createRadialGradient(ex, 468, 6, ex, 468, 52);
      lid.addColorStop(0, 'rgba(84, 44, 28, 0.26)');
      lid.addColorStop(1, 'rgba(84, 44, 28, 0)');
      ctx.fillStyle = lid;
      ctx.fillRect(ex - 60, 408, 120, 120);
    });

    // Subtle soft jawline & chin beard shadow matching portrait
    const jawGrad = ctx.createLinearGradient(0, 610, 0, 880);
    jawGrad.addColorStop(0, 'rgba(26, 18, 15, 0)');
    jawGrad.addColorStop(0.45, 'rgba(26, 18, 15, 0.16)');
    jawGrad.addColorStop(1, 'rgba(22, 15, 12, 0.34)');
    ctx.fillStyle = jawGrad;
    ctx.beginPath();
    ctx.ellipse(512, 725, 220, 150, 0, 0, Math.PI);
    ctx.fill();

    // Subtle sideburn fade along temples
    const leftSide = ctx.createLinearGradient(290, 0, 355, 0);
    leftSide.addColorStop(0, 'rgba(24, 18, 18, 0.55)');
    leftSide.addColorStop(1, 'rgba(24, 18, 18, 0)');
    ctx.fillStyle = leftSide;
    ctx.fillRect(290, 380, 65, 280);

    const rightSide = ctx.createLinearGradient(734, 0, 669, 0);
    rightSide.addColorStop(0, 'rgba(24, 18, 18, 0.55)');
    rightSide.addColorStop(1, 'rgba(24, 18, 18, 0)');
    ctx.fillStyle = rightSide;
    ctx.fillRect(669, 380, 65, 280);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Curly Fade Hair Micro-Bump Texture
  function createCurlHairTextures() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#151418';
    ctx.fillRect(0, 0, 512, 512);

    const b = document.createElement('canvas');
    b.width = 512;
    b.height = 512;
    const bctx = b.getContext('2d');
    bctx.fillStyle = '#505050';
    bctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 950; i++) {
      const x = (i * 197) % 512;
      const y = (i * 313) % 512;
      const r = 3 + (i % 5);
      ctx.fillStyle = i % 2 === 0 ? '#1d1c22' : '#0e0d10';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      bctx.fillStyle = i % 2 === 0 ? '#d8d8d8' : '#303030';
      bctx.beginPath();
      bctx.arc(x, y, r, 0, Math.PI * 2);
      bctx.fill();
    }

    const colorTex = new THREE.CanvasTexture(c);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    const bumpTex = new THREE.CanvasTexture(b);
    return { colorTex, bumpTex };
  }

  // Materials
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xb9754d,
    roughness: 0.48,
    metalness: 0.02,
  });
  const headSkinMat = new THREE.MeshStandardMaterial({
    map: createFaceTexture(),
    roughness: 0.45,
    metalness: 0.02,
  });
  const { colorTex: hairColorTex, bumpTex: hairBumpTex } = createCurlHairTextures();
  const hairMat = new THREE.MeshStandardMaterial({
    map: hairColorTex,
    bumpMap: hairBumpTex,
    bumpScale: 0.018,
    roughness: 0.78,
    metalness: 0.04,
  });
  const facialHairMat = new THREE.MeshStandardMaterial({
    color: 0x161416,
    roughness: 0.74,
  });
  const { colorTex: shirtTex, bumpTex: shirtBumpTex } = createStripedShirtTextures();
  const shirtMat = new THREE.MeshStandardMaterial({
    map: shirtTex,
    bumpMap: shirtBumpTex,
    bumpScale: 0.008,
    roughness: 0.58,
    metalness: 0.02,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: 0xe6e3dc,
    roughness: 0.5,
  });
  const buttonMat = new THREE.MeshStandardMaterial({
    color: 0xf4f2ee,
    roughness: 0.26,
  });
  const trouserMat = new THREE.MeshStandardMaterial({
    color: 0x252d3c,
    roughness: 0.62,
    metalness: 0.05,
  });
  const beltMat = new THREE.MeshStandardMaterial({
    color: 0x1b2230,
    roughness: 0.46,
    metalness: 0.08,
  });
  const shoeUpperMat = new THREE.MeshStandardMaterial({
    color: 0x181f2c,
    roughness: 0.34,
    metalness: 0.14,
  });
  const shoeSoleMat = new THREE.MeshStandardMaterial({
    color: 0xeff1f4,
    roughness: 0.38,
  });
  const accentGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffa620,
    roughness: 0.3,
    metalness: 0.3,
  });
  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xfcfcfc,
    roughness: 0.16,
  });
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x2b170e,
    roughness: 0.18,
  });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x070606 });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const lipUpperMat = new THREE.MeshStandardMaterial({
    color: 0x87453a,
    roughness: 0.44,
  });
  const lipLowerMat = new THREE.MeshStandardMaterial({
    color: 0x9f574a,
    roughness: 0.4,
  });
  const teethMat = new THREE.MeshStandardMaterial({
    color: 0xf7f5f0,
    roughness: 0.24,
  });

  // Character hierarchy
  const characterRoot = new THREE.Group();
  scene.add(characterRoot);

  const bodyPivot = new THREE.Group();
  characterRoot.add(bodyPivot);

  // Tailored Trouser Legs + Sleek Navy White-Soled Sneakers
  function createLeg(side) {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.118, 1.38, 0);
    legGroup.rotation.z = side * 0.022;

    // Smooth tapered trouser leg profile via LatheGeometry
    const legPoints = [
      new THREE.Vector2(0.072, -1.21),
      new THREE.Vector2(0.078, -1.04),
      new THREE.Vector2(0.094, -0.78),
      new THREE.Vector2(0.104, -0.58),
      new THREE.Vector2(0.124, -0.32),
      new THREE.Vector2(0.142, 0.0),
    ];
    const trouserGeo = new THREE.LatheGeometry(legPoints, 24);
    trouserGeo.scale(1.0, 1.0, 0.88);
    const trouserMesh = new THREE.Mesh(trouserGeo, trouserMat);
    legGroup.add(trouserMesh);

    // Ankle cuff & subtle skin ankle
    const hem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.077, 0.075, 0.036, 20),
      beltMat
    );
    hem.scale.set(1.0, 1.0, 0.88);
    hem.position.y = -1.21;
    legGroup.add(hem);

    const ankle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.05, 0.07, 16),
      skinMat
    );
    ankle.position.y = -1.255;
    legGroup.add(ankle);

    // Crisp Navy Sneaker with White Cupsole
    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -1.32, 0.072);
    shoeGroup.rotation.y = side * 0.11;

    const whiteSole = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.088, 0.175, 8, 16),
      shoeSoleMat
    );
    whiteSole.rotation.x = Math.PI / 2;
    whiteSole.scale.set(0.95, 1.0, 0.34);
    whiteSole.position.y = -0.024;
    shoeGroup.add(whiteSole);

    const upper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.082, 0.155, 8, 16),
      shoeUpperMat
    );
    upper.rotation.x = Math.PI / 2;
    upper.scale.set(0.92, 1.0, 0.58);
    upper.position.y = 0.015;
    shoeGroup.add(upper);

    // Subtle white lace vamp accent
    const lacePatch = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.012, 0.075),
      beltMat
    );
    lacePatch.position.set(0, 0.052, 0.045);
    lacePatch.rotation.x = 0.22;
    shoeGroup.add(lacePatch);

    legGroup.add(shoeGroup);
    return legGroup;
  }

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  bodyPivot.add(leftLeg, rightLeg);

  // Pelvis & Tailored Button-Tab Waistband matching portrait
  const pelvis = new THREE.Mesh(
    new THREE.CylinderGeometry(0.238, 0.248, 0.22, 28),
    trouserMat
  );
  pelvis.scale.set(1.06, 1.0, 0.66);
  pelvis.position.y = 1.4;
  bodyPivot.add(pelvis);

  const waistband = new THREE.Mesh(
    new THREE.CylinderGeometry(0.242, 0.24, 0.068, 28),
    beltMat
  );
  waistband.scale.set(1.07, 1.0, 0.67);
  waistband.position.y = 1.5;
  bodyPivot.add(waistband);

  // Waistband button tab detail
  const waistTab = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.045, 0.016),
    trouserMat
  );
  waistTab.position.set(-0.04, 1.5, 0.162);
  bodyPivot.add(waistTab);

  const waistButton = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.012, 12),
    beltMat
  );
  waistButton.rotation.x = Math.PI / 2;
  waistButton.position.set(-0.068, 1.5, 0.172);
  bodyPivot.add(waistButton);

  // Anatomical Sloped-Shoulder Torso (Striped Mandarin-Collar Shirt)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 1.52;
  bodyPivot.add(torsoGroup);

  // Sculpted torso cylinder with natural sloped shoulder trapezius -> chest -> tailored waist
  const torsoGeo = new THREE.CylinderGeometry(1, 1, 0.74, 36, 20);
  const tPos = torsoGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    let x = tPos.getX(i);
    let y = tPos.getY(i); // -0.37 to +0.37
    let z = tPos.getZ(i);
    const yn = (y + 0.37) / 0.74; // 0 waist -> 1 collar

    let rx = 0.245;
    let rz = 0.162;

    if (yn < 0.35) {
      // Slim waist to chest flare
      const k = yn / 0.35;
      rx = 0.24 + k * 0.048;
      rz = 0.158 + k * 0.024;
    } else if (yn < 0.78) {
      // Athletic chest / upper torso
      const k = (yn - 0.35) / 0.43;
      rx = 0.288 + Math.sin(k * Math.PI * 0.65) * 0.028;
      rz = 0.182 + Math.sin(k * Math.PI * 0.5) * 0.014;
    } else {
      // Smooth trapezius shoulder slope tapering toward collar!
      const k = (yn - 0.78) / 0.22;
      const ease = k * k;
      rx = 0.295 * (1 - ease * 0.62);
      rz = 0.184 * (1 - ease * 0.36);
      y -= ease * 0.018 * Math.abs(x);
    }

    tPos.setXYZ(i, x * rx, y + 0.37, z * rz);
  }
  torsoGeo.computeVertexNormals();
  const torsoMesh = new THREE.Mesh(torsoGeo, shirtMat);
  torsoGroup.add(torsoMesh);

  // Center shirt placket & 4 crisp small buttons
  const placket = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 0.56, 0.018),
    cuffMat
  );
  placket.position.set(0, 0.295, 0.178);
  torsoGroup.add(placket);

  for (let b = 0; b < 4; b++) {
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0085, 0.0085, 0.01, 12),
      buttonMat
    );
    btn.rotation.x = Math.PI / 2;
    btn.position.set(0, 0.12 + b * 0.135, 0.188);
    torsoGroup.add(btn);
  }

  // Solid Mandarin Collar Ring flush on shoulders (no floating neck gap)
  const collarBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.112, 0.124, 0.048, 24),
    shirtMat
  );
  collarBase.scale.set(1.0, 1.0, 0.92);
  collarBase.position.set(0, 0.742, 0.006);
  torsoGroup.add(collarBase);

  const collarBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.098, 0.018, 10, 26, Math.PI * 1.55),
    cuffMat
  );
  collarBand.rotation.x = Math.PI / 2;
  collarBand.rotation.z = Math.PI * 0.725;
  collarBand.position.set(0, 0.768, 0.01);
  torsoGroup.add(collarBand);

  // Sculpted Neck seated deeply into collar
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.084, 0.098, 0.22, 22),
    skinMat
  );
  neck.position.set(0, 0.765, 0.01);
  torsoGroup.add(neck);

  // Subtle open V-collar throat skin wedge flush at front
  const collarSkin = new THREE.Mesh(
    new THREE.ConeGeometry(0.046, 0.12, 16),
    skinMat
  );
  collarSkin.rotation.x = Math.PI;
  collarSkin.scale.set(0.92, 1.0, 0.45);
  collarSkin.position.set(0, 0.70, 0.118);
  torsoGroup.add(collarSkin);

  // Natural Fitted Sleeves + Exposed Forearms + Sculpted Hands
  function createArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.272, 0.618, 0.0);

    const shCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.084, 18, 16),
      shirtMat
    );
    shCap.scale.set(0.95, 1.05, 0.92);
    shoulder.add(shCap);

    // Fitted striped sleeve tapering to elbow cuff
    const upperSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.068, 0.33, 20),
      shirtMat
    );
    upperSleeve.position.y = -0.165;
    shoulder.add(upperSleeve);

    // Rolled-up double cuff band at elbow
    const rolledCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.073, 0.052, 20),
      cuffMat
    );
    rolledCuff.position.y = -0.32;
    shoulder.add(rolledCuff);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.34, 0);
    shoulder.add(elbow);

    // Tapered anatomical forearm (warm brown skin)
    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.044, 0.31, 18),
      skinMat
    );
    forearm.position.y = -0.155;
    elbow.add(forearm);

    const hand = new THREE.Group();
    hand.position.set(0, -0.335, 0.01);
    elbow.add(hand);

    const palm = new THREE.Mesh(
      new THREE.SphereGeometry(0.054, 16, 14),
      skinMat
    );
    palm.scale.set(0.84, 1.32, 0.56);
    hand.add(palm);

    const fingers = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.028, 0.052, 6, 10),
      skinMat
    );
    fingers.scale.set(1.22, 1.0, 0.52);
    fingers.position.set(0, -0.052, 0.006);
    hand.add(fingers);

    const thumb = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.015, 0.042, 6, 10),
      skinMat
    );
    thumb.position.set(-side * 0.042, 0.015, 0.022);
    thumb.rotation.z = side * 0.6;
    hand.add(thumb);

    return { shoulder, elbow, hand };
  }

  // Anatomical right arm (-X, viewer's left) & Anatomical left arm (+X, viewer's right)
  const charRightArm = createArm(-1);
  const charLeftArm = createArm(1);
  torsoGroup.add(charRightArm.shoulder, charLeftArm.shoulder);

  // Interactive Props (Holo-tablet for IT Support, Parcel for Logistics)
  const holoTablet = new THREE.Group();
  const tabletBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.19, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x101824,
      emissive: 0x2563eb,
      emissiveIntensity: 0.55,
      roughness: 0.2,
    })
  );
  const tabletScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.15),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  tabletScreen.position.z = 0.012;
  holoTablet.add(tabletBody, tabletScreen);
  holoTablet.position.set(-0.04, -0.02, 0.13);
  holoTablet.rotation.x = -0.7;
  holoTablet.visible = false;
  charLeftArm.hand.add(holoTablet);

  const parcelProp = new THREE.Group();
  const parcelBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xc58b52, roughness: 0.65 })
  );
  const parcelTape = new THREE.Mesh(
    new THREE.BoxGeometry(0.225, 0.036, 0.205),
    accentGoldMat
  );
  parcelProp.add(parcelBox, parcelTape);
  parcelProp.position.set(-0.14, -0.04, 0.16);
  parcelProp.visible = false;
  charLeftArm.hand.add(parcelProp);

  // Seamless Sculpted Realistic-Stylized Head (1:6.5 scale, zero jaw seam)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.855, 0.012);
  torsoGroup.add(headGroup);

  const headGeo = new THREE.SphereGeometry(0.225, 48, 40);
  // Rotate geometry first so UV center (u=0.5) faces +Z cleanly
  headGeo.rotateY(-Math.PI / 2);
  const hPos = headGeo.attributes.position;
  for (let i = 0; i < hPos.count; i++) {
    let x = hPos.getX(i);
    let y = hPos.getY(i);
    let z = hPos.getZ(i);

    // Proportions: natural tall oval cranium
    x *= 0.86;
    y *= 1.15;
    z *= 0.94;

    // Taper lower third cleanly into natural masculine jaw & rounded chin
    if (y < 0.01) {
      const k = Math.min(1, (-y + 0.01) / 0.26);
      x *= 1 - k * 0.34;
      if (z > 0) z *= 1 - k * 0.18;
      // Gently flatten underside of jaw
      if (y < -0.18) y = -0.18 + (y + 0.18) * 0.65;
    } else if (y > 0.06) {
      // Slight temple slimming above cheekbones
      const k = Math.min(1, (y - 0.06) / 0.2);
      x *= 1 - k * 0.06;
    }

    // Gentle flattening on front face plane
    if (z > 0.14 && Math.abs(x) < 0.15) {
      z = 0.14 + (z - 0.14) * 0.88;
    }

    hPos.setXYZ(i, x, y + 0.24, z);
  }
  headGeo.computeVertexNormals();

  const headMesh = new THREE.Mesh(headGeo, headSkinMat);
  headGroup.add(headMesh);

  // Subtle Natural Ears
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 14, 14),
      skinMat
    );
    ear.scale.set(0.42, 1.05, 0.65);
    ear.position.set(side * 0.194, 0.225, -0.018);
    ear.rotation.z = side * -0.12;
    headGroup.add(ear);
  });

  // Refined Sculpted Nose (natural bridge + nostrils wing width)
  const noseBridge = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.016, 0.05, 6, 12),
    skinMat
  );
  noseBridge.position.set(0, 0.232, 0.206);
  noseBridge.rotation.x = -0.22;
  headGroup.add(noseBridge);

  const noseTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.024, 14, 14),
    skinMat
  );
  noseTip.scale.set(1.12, 0.78, 0.94);
  noseTip.position.set(0, 0.198, 0.222);
  headGroup.add(noseTip);

  // Crisp Tailored Mustache + Subtle Chin Goatee matching uploaded portrait
  [-1, 1].forEach((side) => {
    const stache = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.0085, 0.038, 6, 12),
      facialHairMat
    );
    stache.position.set(side * 0.025, 0.162, 0.207);
    stache.rotation.z = Math.PI / 2 + side * -0.24;
    stache.rotation.y = side * -0.22;
    headGroup.add(stache);
  });

  const goateePatch = new THREE.Mesh(
    new THREE.TorusGeometry(0.036, 0.0085, 8, 18, Math.PI * 0.8),
    facialHairMat
  );
  goateePatch.rotation.z = Math.PI + Math.PI * 0.1;
  goateePatch.scale.set(1.15, 0.62, 0.5);
  goateePatch.position.set(0, 0.102, 0.188);
  headGroup.add(goateePatch);

  // Tight Curly Taper-Fade Hair matching portrait (sleek hairline + micro-curls)
  const hairGroup = new THREE.Group();
  headGroup.add(hairGroup);

  const fadeCapGeo = new THREE.SphereGeometry(0.214, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const fadeCap = new THREE.Mesh(fadeCapGeo, hairMat);
  fadeCap.scale.set(0.89, 1.09, 0.97);
  fadeCap.position.set(0, 0.275, -0.02);
  fadeCap.rotation.x = -0.32;
  hairGroup.add(fadeCap);

  // Tight fine curly crown clusters hugging the scalp closely (sleek fade silhouette)
  const curlSeed = [
    [0, 0.482, 0.03, 0.042],
    [-0.055, 0.478, 0.045, 0.038],
    [0.055, 0.478, 0.045, 0.038],
    [-0.105, 0.46, 0.035, 0.034],
    [0.105, 0.46, 0.035, 0.034],
    [0, 0.47, 0.095, 0.036],
    [-0.052, 0.464, 0.105, 0.034],
    [0.052, 0.464, 0.105, 0.034],
    [-0.098, 0.448, 0.088, 0.03],
    [0.098, 0.448, 0.088, 0.03],
    [0, 0.446, 0.142, 0.031],
    [-0.048, 0.442, 0.14, 0.028],
    [0.048, 0.442, 0.14, 0.028],
    [-0.125, 0.43, 0.05, 0.028],
    [0.125, 0.43, 0.05, 0.028],
    [0, 0.474, -0.045, 0.04],
    [-0.062, 0.466, -0.045, 0.036],
    [0.062, 0.466, -0.045, 0.036],
    [-0.115, 0.445, -0.04, 0.032],
    [0.115, 0.445, -0.04, 0.032],
    [0, 0.45, -0.105, 0.038],
    [-0.065, 0.44, -0.102, 0.034],
    [0.065, 0.44, -0.102, 0.034],
  ];
  curlSeed.forEach(([x, y, z, r]) => {
    const curl = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), hairMat);
    curl.scale.set(1.05, 0.78, 1.0);
    curl.position.set(x, y, z);
    hairGroup.add(curl);
  });

  // Calm Almond Eyes with Eyelids & Cursor-Tracking Pupils
  function createEye(xOffset) {
    const eyeSocket = new THREE.Group();
    eyeSocket.position.set(xOffset, 0.258, 0.184);

    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 18, 18),
      scleraMat
    );
    sclera.scale.set(1.16, 0.62, 0.48);
    eyeSocket.add(sclera);

    // Subtle upper eyelid rim for realistic calm gaze
    const upperLid = new THREE.Mesh(
      new THREE.TorusGeometry(0.032, 0.0045, 8, 16, Math.PI),
      facialHairMat
    );
    upperLid.scale.set(1.12, 0.64, 0.6);
    upperLid.position.set(0, 0.002, 0.011);
    eyeSocket.add(upperLid);

    const pupilGroup = new THREE.Group();
    pupilGroup.position.z = 0.014;
    eyeSocket.add(pupilGroup);

    const iris = new THREE.Mesh(
      new THREE.SphereGeometry(0.0165, 14, 14),
      irisMat
    );
    iris.scale.set(1, 1, 0.42);
    pupilGroup.add(iris);

    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 12, 12),
      pupilMat
    );
    pupil.scale.set(1, 1, 0.45);
    pupil.position.z = 0.005;
    pupilGroup.add(pupil);

    const sparkle = new THREE.Mesh(
      new THREE.SphereGeometry(0.0038, 8, 8),
      catchlightMat
    );
    sparkle.position.set(0.005, 0.005, 0.009);
    pupilGroup.add(sparkle);

    return { eyeSocket, pupilGroup };
  }

  const leftEye = createEye(-0.068);
  const rightEye = createEye(0.068);
  headGroup.add(leftEye.eyeSocket, rightEye.eyeSocket);

  // Expressive Natural Eyebrows
  function createBrow(side) {
    const brow = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.0085, 0.056, 6, 12),
      facialHairMat
    );
    brow.rotation.z = Math.PI / 2 + side * -0.07;
    brow.position.set(side * 0.07, 0.302, 0.194);
    return brow;
  }
  const leftBrow = createBrow(-1);
  const rightBrow = createBrow(1);
  headGroup.add(leftBrow, rightBrow);

  // Confident Warm Smile Lips (never a shocked O-mouth)
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, 0.132, 0.204);
  headGroup.add(mouthGroup);

  const upperLip = new THREE.Mesh(
    new THREE.TorusGeometry(0.036, 0.0055, 8, 20, Math.PI * 0.78),
    lipUpperMat
  );
  upperLip.rotation.z = Math.PI + Math.PI * 0.11;
  upperLip.scale.set(1.15, 0.58, 0.7);
  upperLip.position.set(0, 0.015, 0.001);
  mouthGroup.add(upperLip);

  const smileGap = new THREE.Mesh(
    new THREE.TorusGeometry(0.031, 0.0048, 8, 20, Math.PI * 0.72),
    teethMat
  );
  smileGap.rotation.z = Math.PI + Math.PI * 0.14;
  smileGap.scale.set(1.06, 0.55, 0.6);
  smileGap.position.set(0, 0.01, 0.001);
  smileGap.visible = false;
  mouthGroup.add(smileGap);

  const lowerLip = new THREE.Mesh(
    new THREE.TorusGeometry(0.034, 0.007, 8, 20, Math.PI * 0.72),
    lipLowerMat
  );
  lowerLip.rotation.z = Math.PI + Math.PI * 0.14;
  lowerLip.scale.set(1.04, 0.72, 0.75);
  lowerLip.position.set(0, 0.008, 0.002);
  mouthGroup.add(lowerLip);

  // Interactive State
  let targetYaw = -0.14;
  let currentYaw = -0.14;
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
  let blinkTimer = 3.2;
  let isBlinking = false;
  let isMinimized = false;
  let bubbleTimeout = null;
  let clickIndex = 0;

  const AMBIENT_MESSAGES = [
    { text: 'Hai! 👋', pose: 'wave', expr: 'hai' },
    { text: 'How you feel today? 😊', pose: 'idle', expr: 'happy' },
    { text: 'Drag me to spin 360°! 🔄', pose: 'showcase', expr: 'excited' },
    { text: 'Open for IT & Ops roles in UAE!', pose: 'thumbsup', expr: 'excited' },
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
      const twoPi = Math.PI * 2;
      targetYaw = Math.round(currentYaw / twoPi) * twoPi - 0.14;
      targetPitch = 0;
    }
    if (options.jump) {
      jumpBoost = 0.16;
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
    const h = canvasWrap.clientHeight || 400;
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
      const cy = rect.top + rect.height * 0.25;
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
    targetPitch = Math.max(-0.26, Math.min(0.26, targetPitch + dy * 0.005));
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
      const twoPi = Math.PI * 2;
      targetYaw = Math.round(currentYaw / twoPi) * twoPi - 0.14;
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

  // Greet immediately on boot while keeping confident portrait stance
  window.setTimeout(() => {
    showBubble('Hai! 👋 Move mouse or drag me!', 6500);
  }, 180);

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

    if (!isDragging && Math.abs(yawVelocity) > 0.0005) {
      targetYaw += yawVelocity;
      yawVelocity *= 0.92;
    }

    currentYaw = lerp(currentYaw, targetYaw, 0.12);
    currentPitch = lerp(currentPitch, targetPitch, 0.12);

    characterRoot.rotation.y = currentYaw;
    characterRoot.rotation.x = currentPitch;

    jumpBoost = Math.max(0, jumpBoost - dt * 0.85);
    const jumpArc = Math.sin((jumpBoost / 0.16) * Math.PI) * 0.14;
    const idleBob = prefersReducedMotion ? 0 : Math.sin(t * 1.9) * 0.015;
    bodyPivot.position.y = idleBob + jumpArc;

    // Head & Eye cursor tracking
    headLookX = lerp(headLookX, pointerNdcX * 0.42, 0.12);
    headLookY = lerp(headLookY, pointerNdcY * 0.22, 0.12);

    let headTiltZ = 0;
    if (currentPose === 'wave') headTiltZ = 0.05;
    else if (currentPose === 'impressed') headTiltZ = -0.06;

    headGroup.rotation.y = headLookX * 0.72;
    headGroup.rotation.x = headLookY * 0.56;
    headGroup.rotation.z = lerp(headGroup.rotation.z, headTiltZ, 0.12);

    const pupilX = Math.max(-0.009, Math.min(0.009, pointerNdcX * 0.011));
    const pupilY = Math.max(-0.007, Math.min(0.007, -pointerNdcY * 0.008));
    leftEye.pupilGroup.position.x = lerp(leftEye.pupilGroup.position.x, pupilX, 0.22);
    leftEye.pupilGroup.position.y = lerp(leftEye.pupilGroup.position.y, pupilY, 0.22);
    rightEye.pupilGroup.position.x = lerp(rightEye.pupilGroup.position.x, pupilX, 0.22);
    rightEye.pupilGroup.position.y = lerp(rightEye.pupilGroup.position.y, pupilY, 0.22);

    blinkTimer -= dt;
    if (blinkTimer <= 0 && !isBlinking) {
      isBlinking = true;
      blinkTimer = 3.2 + Math.random() * 2.8;
    }
    const targetEyeScaleY =
      currentExpression === 'wink' ? 0.14 : isBlinking ? 0.1 : 1;
    const leftEyeTargetY = isBlinking ? 0.1 : 1;
    leftEye.eyeSocket.scale.y = lerp(leftEye.eyeSocket.scale.y, leftEyeTargetY, 0.45);
    rightEye.eyeSocket.scale.y = lerp(rightEye.eyeSocket.scale.y, targetEyeScaleY, 0.45);
    if (isBlinking && leftEye.eyeSocket.scale.y < 0.22) {
      isBlinking = false;
    }

    // Subtle Natural Brows
    let browLiftL = 0;
    let browLiftR = 0;
    let browTilt = 0;
    if (currentExpression === 'excited' || currentExpression === 'hai') {
      browLiftL = 0.012;
      browLiftR = 0.012;
    } else if (currentExpression === 'impressed') {
      browLiftL = 0.016;
      browLiftR = 0.004;
      browTilt = 0.08;
    } else if (currentExpression === 'focused') {
      browLiftL = -0.007;
      browLiftR = -0.007;
      browTilt = -0.1;
    }

    leftBrow.position.y = lerp(leftBrow.position.y, 0.302 + browLiftL, 0.16);
    rightBrow.position.y = lerp(rightBrow.position.y, 0.302 + browLiftR, 0.16);
    leftBrow.rotation.z = lerp(leftBrow.rotation.z, Math.PI / 2 + 0.07 - browTilt, 0.16);
    rightBrow.rotation.z = lerp(rightBrow.rotation.z, Math.PI / 2 - 0.07 + browTilt, 0.16);

    // Warm Smiling Expression (reveals subtle tooth gleam on big smiles, never shocked O)
    const bigSmile =
      currentExpression === 'excited' ||
      currentExpression === 'hai' ||
      currentExpression === 'impressed';
    smileGap.visible = bigSmile;
    lowerLip.position.y = lerp(lowerLip.position.y, bigSmile ? 0.003 : 0.008, 0.18);
    mouthGroup.scale.x = lerp(
      mouthGroup.scale.x,
      currentExpression === 'focused' ? 0.85 : bigSmile ? 1.12 : 1.0,
      0.16
    );

    // Anatomical Pose Targets
    // Default idle = uploaded portrait stance:
    // charRightArm (-X, viewer's left): relaxed naturally by side
    // charLeftArm (+X, viewer's right): forearm bent inward with hand tucked by left pocket
    let rShX = 0.04,
      rShZ = -0.06,
      rElX = -0.14,
      rElZ = 0.05;
    let lShX = 0.08,
      lShZ = 0.16,
      lElX = -0.58,
      lElZ = -0.48;
    let torsoRotX = 0;

    if (currentPose === 'wave') {
      // Right hand raised gracefully near shoulder/head waving
      rShZ = -2.42;
      rShX = -0.18;
      rElX = -0.35;
      rElZ = 0.36 + Math.sin(t * 9.0) * 0.28;
    } else if (currentPose === 'triage') {
      lShX = -0.86;
      lShZ = 0.2;
      lElX = -0.78;
      lElZ = 0;
      rShX = -0.92;
      rShZ = -0.2;
      rElX = -0.68 + Math.sin(t * 10) * 0.12;
      torsoRotX = 0.04;
    } else if (currentPose === 'logistics') {
      lShX = -0.78;
      lShZ = 0.2;
      lElX = -0.84;
      lElZ = 0;
      rShX = -0.78;
      rShZ = -0.2;
      rElX = -0.84;
    } else if (currentPose === 'thumbsup' || currentPose === 'showcase') {
      rShX = -1.1;
      rShZ = -0.35;
      rElX = -0.58;
      lShZ = currentPose === 'showcase' ? 0.45 : 0.24;
      lShX = currentPose === 'showcase' ? -0.55 : 0.05;
      lElX = currentPose === 'showcase' ? -0.48 : -0.44;
      lElZ = currentPose === 'showcase' ? 0 : -0.34;
    } else if (currentPose === 'celebrate') {
      rShZ = -2.35;
      lShZ = 2.35;
      rElX = -0.24;
      lElX = -0.24;
      lElZ = 0;
    } else if (currentPose === 'impressed') {
      rShX = -0.76;
      rShZ = -0.3;
      rElX = -0.82;
      torsoRotX = 0.05;
    } else {
      const sway = prefersReducedMotion ? 0 : Math.sin(t * 1.4) * 0.018;
      rShX = 0.04 + sway;
      lShX = 0.05 - sway * 0.5;
    }

    charRightArm.shoulder.rotation.x = lerp(charRightArm.shoulder.rotation.x, rShX, 0.16);
    charRightArm.shoulder.rotation.z = lerp(charRightArm.shoulder.rotation.z, rShZ, 0.16);
    charRightArm.elbow.rotation.x = lerp(charRightArm.elbow.rotation.x, rElX, 0.16);
    charRightArm.elbow.rotation.z = lerp(charRightArm.elbow.rotation.z, rElZ, 0.16);

    charLeftArm.shoulder.rotation.x = lerp(charLeftArm.shoulder.rotation.x, lShX, 0.16);
    charLeftArm.shoulder.rotation.z = lerp(charLeftArm.shoulder.rotation.z, lShZ, 0.16);
    charLeftArm.elbow.rotation.x = lerp(charLeftArm.elbow.rotation.x, lElX, 0.16);
    charLeftArm.elbow.rotation.z = lerp(charLeftArm.elbow.rotation.z, lElZ, 0.16);

    torsoGroup.rotation.x = lerp(torsoGroup.rotation.x, torsoRotX, 0.12);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
