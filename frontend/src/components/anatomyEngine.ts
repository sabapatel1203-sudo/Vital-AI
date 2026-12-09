import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────────
   BIOLOGICALLY REALISTIC ANATOMICAL MATERIALS
   Natural anatomical palette with scientific accuracy
   ───────────────────────────────────────────────────────────── */
export const boneMaterial = new THREE.MeshStandardMaterial({
  color: 0xEDE4D4, // Natural osseous cortical bone
  roughness: 0.38,
  metalness: 0.06,
});

export const cartilageMaterial = new THREE.MeshStandardMaterial({
  color: 0xD8E2DC, // Natural fibrocartilage & costal cartilage
  roughness: 0.35,
  metalness: 0.04,
  transparent: true,
  opacity: 0.85,
});

export const teethMaterial = new THREE.MeshStandardMaterial({
  color: 0xFAF7F2, // Enamel white
  roughness: 0.18,
  metalness: 0.05,
});

export const nerveMaterial = new THREE.MeshStandardMaterial({
  color: 0xE09F3E, // Synaptic Amber Gold
  roughness: 0.25,
  metalness: 0.28,
  emissive: 0xB87314,
  emissiveIntensity: 0.88,
});

export const nerveThinMaterial = new THREE.MeshStandardMaterial({
  color: 0xF5D061,
  roughness: 0.30,
  emissive: 0x945B07,
  emissiveIntensity: 0.75,
});

export const arterialMaterial = new THREE.MeshStandardMaterial({
  color: 0xC81D25, // Oxygenated arterial blood red
  roughness: 0.22,
  metalness: 0.32,
  emissive: 0x820D13,
  emissiveIntensity: 0.75,
});

export const venousMaterial = new THREE.MeshStandardMaterial({
  color: 0x2A5C91, // Deoxygenated venous return blue
  roughness: 0.28,
  metalness: 0.30,
  emissive: 0x142B47,
  emissiveIntensity: 0.65,
});

export const muscleMaterial = new THREE.MeshStandardMaterial({
  color: 0x96323B, // Striated skeletal muscle
  roughness: 0.48,
  metalness: 0.10,
  emissive: 0x481419,
  emissiveIntensity: 0.35,
});

export const lymphMaterial = new THREE.MeshStandardMaterial({
  color: 0x52B788, // Lymphatic nodes & thoracic channels
  roughness: 0.30,
  metalness: 0.20,
  emissive: 0x1B4332,
  emissiveIntensity: 0.50,
});

export const reproductiveMaterial = new THREE.MeshStandardMaterial({
  color: 0xB85C6F, // Pelvic parenchymal tissue
  roughness: 0.35,
  metalness: 0.12,
  emissive: 0x5A1B28,
  emissiveIntensity: 0.40,
});

export const integumentaryMaterial = new THREE.MeshStandardMaterial({
  color: 0xE8C8B4, // Dermal tone
  roughness: 0.35,
  metalness: 0.05,
  transparent: true,
  opacity: 0.22,
  depthWrite: false,
  side: THREE.DoubleSide,
});

/* ─────────────────────────────────────────────────────────────
   1. COMPLETE NERVOUS & OCULAR SYSTEM
   (Cerebrum Lobes, Sulci/Gyri, Brainstem, 12 Cranial Nerves,
    Hyper-Realistic Eyes, Spinal Cord, 31 Nerve Roots,
    Sympathetic Chains, Brachial & Lumbosacral Plexuses)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteNervousSystem(): {
  group: THREE.Group;
  brainMesh: THREE.Group;
  eyesMesh: THREE.Group;
} {
  const nervousGroup = new THREE.Group();
  nervousGroup.name = 'nervous';

  // ── A. THE OCULAR SYSTEM (Orbital Globes, Cornea, Iris, Muscles, Optic Nerves) ──
  const eyesGroup = new THREE.Group();
  eyesGroup.name = 'eyes';

  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xFFFFFF,
    roughness: 0.12,
    metalness: 0.05,
  });

  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x2563EB, // Sapphire iris
    roughness: 0.20,
    metalness: 0.25,
    emissive: 0x1D4ED8,
    emissiveIntensity: 0.4,
  });

  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x050508 });

  const corneaMat = new THREE.MeshPhysicalMaterial({
    color: 0xFFFFFF,
    transmission: 0.95,
    opacity: 1,
    transparent: true,
    roughness: 0.02,
    ior: 1.376,
  });

  const eyeMuscleMat = new THREE.MeshStandardMaterial({
    color: 0x96323B,
    roughness: 0.40,
    emissive: 0x481419,
    emissiveIntensity: 0.3,
  });

  [-0.095, 0.095].forEach((eyeX) => {
    const singleEye = new THREE.Group();
    // Positioned inside orbital socket of skull
    singleEye.position.set(eyeX, 1.48, 0.21);

    // Sclera Globe (24mm anatomical diameter)
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.048, 24, 24), scleraMat);
    singleEye.add(sclera);

    // Iris Ring & Limbal Border
    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.024, 24), irisMat);
    iris.position.set(0, 0, 0.046);
    singleEye.add(iris);

    // Pupil
    const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.011, 20), pupilMat);
    pupil.position.set(0, 0, 0.047);
    singleEye.add(pupil);

    // Cornea Transparent Protruding Dome
    const cornea = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.5),
      corneaMat
    );
    cornea.position.set(0, 0, 0.040);
    singleEye.add(cornea);

    // 4 Extraocular Rectus Muscles (Superior, Inferior, Medial, Lateral)
    const rectusDirections: [number, number][] = [
      [0, 0.044],                           // Superior Rectus
      [0, -0.044],                          // Inferior Rectus
      [-0.044 * Math.sign(eyeX), 0],        // Medial Rectus
      [0.044 * Math.sign(eyeX), 0],         // Lateral Rectus
    ];
    rectusDirections.forEach(([rx, ry]) => {
      const muscleCurve = new THREE.LineCurve3(
        new THREE.Vector3(rx, ry, 0.01),
        new THREE.Vector3(rx * 0.4, ry * 0.4, -0.07)
      );
      singleEye.add(new THREE.Mesh(new THREE.TubeGeometry(muscleCurve, 6, 0.005, 5, false), eyeMuscleMat));
    });

    // Optic Nerve (CN II) exiting posterior globe to optic chiasm
    const opticCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0, -0.045),
      new THREE.Vector3(eyeX > 0 ? -0.035 : 0.035, -0.03, -0.11),
      new THREE.Vector3(eyeX > 0 ? -0.075 : 0.075, -0.05, -0.16)
    );
    singleEye.add(new THREE.Mesh(new THREE.TubeGeometry(opticCurve, 12, 0.0075, 8, false), nerveMaterial));

    // Lacrimal Gland in superolateral orbit
    const lacrimalMat = new THREE.MeshStandardMaterial({ color: 0xD8B4A6, roughness: 0.4 });
    const lacrimal = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), lacrimalMat);
    lacrimal.position.set(eyeX > 0 ? 0.038 : -0.038, 0.038, 0.02);
    singleEye.add(lacrimal);

    eyesGroup.add(singleEye);
  });

  // Optic Chiasm beneath hypothalamus
  const chiasm = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.012, 0.022), nerveMaterial);
  chiasm.position.set(0, 1.43, 0.05);
  eyesGroup.add(chiasm);

  // Optic Tracts proceeding to lateral geniculate nuclei
  [-1, 1].forEach((side) => {
    const tractCurve = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.02, 1.43, 0.04),
      new THREE.Vector3(side * 0.06, 1.41, -0.05)
    );
    eyesGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tractCurve, 6, 0.006, 6, false), nerveMaterial));
  });

  nervousGroup.add(eyesGroup);

  // ── B. COMPLETE ANATOMICAL BRAIN (Cerebral Lobes with Gyri/Sulci, Cerebellum, Brainstem) ──
  const brainGroup = new THREE.Group();
  brainGroup.name = 'brain';

  const brainMat = new THREE.MeshStandardMaterial({
    color: 0xD7839C, // Cortical rose
    roughness: 0.40,
    metalness: 0.08,
    emissive: 0x5A1828,
    emissiveIntensity: 0.50,
  });

  // Left & Right Cerebral Hemispheres with sculpted gyri/sulci convolutions
  [-1, 1].forEach((side) => {
    const hemiGeo = new THREE.SphereGeometry(0.20, 36, 36);
    // Sculpt cortical gyri using position displacement
    const pos = hemiGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      // Create undulating cortical gyri ridges
      const gyrusWave = Math.sin(x * 24) * Math.cos(y * 22) * Math.sin(z * 20) * 0.014;
      const sulcusWave = Math.cos(x * 12 + z * 14) * 0.008;
      const displacement = 1.0 + gyrusWave + sulcusWave;
      pos.setXYZ(i, x * displacement, y * displacement, z * displacement);
    }
    hemiGeo.computeVertexNormals();
    hemiGeo.scale(0.84, 0.98, 1.18);

    const hemi = new THREE.Mesh(hemiGeo, brainMat);
    hemi.position.set(side * 0.095, 1.58, 0.04);
    brainGroup.add(hemi);

    // Frontal Lobe anterior pole accentuation
    const frontLobe = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), brainMat);
    frontLobe.scale.set(0.75, 0.9, 1.0);
    frontLobe.position.set(side * 0.08, 1.54, 0.17);
    brainGroup.add(frontLobe);

    // Temporal Lobe lateral-inferior pole
    const tempLobe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), brainMat);
    tempLobe.scale.set(0.7, 0.7, 1.1);
    tempLobe.position.set(side * 0.13, 1.44, 0.02);
    brainGroup.add(tempLobe);
  });

  // Cerebellum (Bilateral posterior folia with distinct vermis)
  const cerebMat = brainMat.clone();
  cerebMat.color.set(0xC2728E);
  [-1, 1].forEach((side) => {
    const cerebGeo = new THREE.SphereGeometry(0.10, 20, 20);
    // Folia horizontal striations
    const pos = cerebGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const folia = Math.sin(y * 65) * 0.006;
      pos.setX(i, pos.getX(i) * (1 + folia));
      pos.setZ(i, pos.getZ(i) * (1 + folia));
    }
    cerebGeo.computeVertexNormals();
    cerebGeo.scale(1.15, 0.75, 0.95);
    const cerebHemi = new THREE.Mesh(cerebGeo, cerebMat);
    cerebHemi.position.set(side * 0.065, 1.40, -0.11);
    brainGroup.add(cerebHemi);
  });

  // Cerebellar Vermis (Midline)
  const vermis = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), cerebMat);
  vermis.scale.set(0.6, 1.2, 0.9);
  vermis.position.set(0, 1.40, -0.11);
  brainGroup.add(vermis);

  // Brainstem: Midbrain, Pons (Rounded bulge), and Medulla Oblongata
  const ponsGeo = new THREE.SphereGeometry(0.065, 16, 16);
  ponsGeo.scale(1.1, 0.9, 1.0);
  const pons = new THREE.Mesh(ponsGeo, brainMat);
  pons.position.set(0, 1.34, -0.02);
  brainGroup.add(pons);

  const medulla = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.026, 0.22, 14),
    brainMat
  );
  medulla.position.set(0, 1.22, -0.05);
  brainGroup.add(medulla);

  // ── C. ALL 12 CRANIAL NERVES (Radiating from Skull Base) ──
  // CN I: Olfactory Tracts & Bulbs
  [-1, 1].forEach((side) => {
    const olfTract = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.10, 6), nerveThinMaterial);
    olfTract.rotation.x = Math.PI * 0.45;
    olfTract.position.set(side * 0.022, 1.48, 0.14);
    brainGroup.add(olfTract);

    const olfBulb = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 6), nerveMaterial);
    olfBulb.position.set(side * 0.022, 1.47, 0.19);
    brainGroup.add(olfBulb);
  });

  // CN III: Oculomotor Nerves
  [-1, 1].forEach((side) => {
    const cn3 = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.003, 0.08, 6), nerveThinMaterial);
    cn3.position.set(side * 0.025, 1.39, 0.05);
    cn3.rotation.x = 0.3;
    brainGroup.add(cn3);
  });

  // CN V: Trigeminal Ganglion & 3 Major Divisions (V1 Ophthalmic, V2 Maxillary, V3 Mandibular)
  [-1, 1].forEach((side) => {
    // Trigeminal Ganglion
    const trigemGanglion = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), nerveMaterial);
    trigemGanglion.position.set(side * 0.08, 1.37, 0.02);
    brainGroup.add(trigemGanglion);

    // V1 Ophthalmic branch (orbit)
    const v1 = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.LineCurve3(new THREE.Vector3(side * 0.08, 1.37, 0.02), new THREE.Vector3(side * 0.09, 1.47, 0.15)),
        6, 0.004, 5, false
      ),
      nerveMaterial
    );
    brainGroup.add(v1);

    // V2 Maxillary branch (infraorbital / cheek)
    const v2 = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.LineCurve3(new THREE.Vector3(side * 0.08, 1.37, 0.02), new THREE.Vector3(side * 0.09, 1.38, 0.17)),
        6, 0.0045, 5, false
      ),
      nerveMaterial
    );
    brainGroup.add(v2);

    // V3 Mandibular branch (jaw / mental nerve)
    const v3 = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CubicBezierCurve3(
          new THREE.Vector3(side * 0.08, 1.37, 0.02),
          new THREE.Vector3(side * 0.10, 1.30, 0.04),
          new THREE.Vector3(side * 0.08, 1.25, 0.10),
          new THREE.Vector3(side * 0.05, 1.23, 0.16)
        ),
        8, 0.005, 5, false
      ),
      nerveMaterial
    );
    brainGroup.add(v3);

    // CN VII: Facial Nerve branches radiating across face
    const facialTrunk = new THREE.Vector3(side * 0.11, 1.34, -0.02);
    const facialBranches = [
      new THREE.Vector3(side * 0.13, 1.48, 0.08),  // Temporal
      new THREE.Vector3(side * 0.14, 1.40, 0.12),  // Zygomatic
      new THREE.Vector3(side * 0.12, 1.32, 0.16),  // Buccal
      new THREE.Vector3(side * 0.09, 1.24, 0.14),  // Marginal mandibular
      new THREE.Vector3(side * 0.07, 1.15, 0.06),  // Cervical
    ];
    facialBranches.forEach((target) => {
      const fbCurve = new THREE.QuadraticBezierCurve3(
        facialTrunk,
        new THREE.Vector3(side * 0.13, (facialTrunk.y + target.y) / 2, 0.04),
        target
      );
      brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(fbCurve, 6, 0.003, 4, false), nerveThinMaterial));
    });

    // CN X: Vagus Nerve (Descending into chest & abdomen along carotid sheath)
    const vagusCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.05, 1.24, -0.04),
      new THREE.Vector3(side * 0.065, 0.85, 0.06),
      new THREE.Vector3(side * 0.045, 0.45, 0.10),
      new THREE.Vector3(side * 0.025, 0.05, 0.08)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(vagusCurve, 16, 0.0055, 6, false), nerveMaterial));

    // CN XI: Accessory Nerve to Trapezius/SCM
    const accCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(side * 0.06, 1.22, -0.06),
      new THREE.Vector3(side * 0.15, 1.05, -0.08),
      new THREE.Vector3(side * 0.24, 0.88, -0.12)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(accCurve, 8, 0.004, 5, false), nerveMaterial));
  });

  // ── D. CONTINUOUS SPINAL CORD & CAUDA EQUINA ──
  // Spinal cord extending from medulla (1.20) to Conus Medullaris (L1-L2, -0.35)
  const cordMat = new THREE.MeshStandardMaterial({
    color: 0xFFEDD5,
    roughness: 0.32,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.65,
  });

  const spinalCord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.016, 1.55, 14),
    cordMat
  );
  spinalCord.position.set(0, 0.42, -0.15);
  brainGroup.add(spinalCord);

  // Conus Medullaris (Tapering tip of cord)
  const conus = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.12, 10), cordMat);
  conus.rotation.x = Math.PI;
  conus.position.set(0, -0.41, -0.15);
  brainGroup.add(conus);

  // Cauda Equina (Horse-tail lumbar & sacral nerve filaments)
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2;
    const rad = 0.006 + Math.random() * 0.006;
    const caudaCurve = new THREE.LineCurve3(
      new THREE.Vector3(Math.cos(angle) * rad, -0.42, -0.15 + Math.sin(angle) * rad),
      new THREE.Vector3(Math.cos(angle) * (rad * 1.5), -0.80 - Math.random() * 0.12, -0.15)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(caudaCurve, 4, 0.0025, 4, false), nerveThinMaterial));
  }

  // ── E. ALL 31 PAIRS OF SPINAL NERVES WITH DORSAL ROOT GANGLIA ──
  for (let s = 0; s < 30; s++) {
    const y = 1.08 - s * 0.062;
    const isBrachial = s >= 4 && s <= 8; // C5-T1 Brachial plexus origins
    const isLumbosacral = s >= 20 && s <= 25; // L1-S1 Sciatic origins

    [-1, 1].forEach((side) => {
      // Dorsal root ganglion bulb
      const drg = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 6), nerveMaterial);
      drg.position.set(side * 0.038, y, -0.15);
      brainGroup.add(drg);

      const rootLength = isBrachial ? 0.22 : isLumbosacral ? 0.24 : 0.12;
      const rootCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, y, -0.15),
        new THREE.Vector3(side * (rootLength * 0.5), y - 0.02, -0.15),
        new THREE.Vector3(side * rootLength, y - 0.04, -0.13)
      );
      brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 8, 0.0045, 5, false), nerveMaterial));
    });
  }

  // ── F. SYMPATHETIC CHAINS & PARAVERTEBRAL GANGLIA (Bilateral Trunks) ──
  [-1, 1].forEach((side) => {
    const gangCount = 20;
    for (let g = 0; g < gangCount; g++) {
      const gy = 0.95 - g * 0.075;
      const ganglion = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), nerveMaterial);
      ganglion.position.set(side * 0.055, gy, -0.12);
      brainGroup.add(ganglion);

      if (g < gangCount - 1) {
        const trunkLink = new THREE.LineCurve3(
          new THREE.Vector3(side * 0.055, gy, -0.12),
          new THREE.Vector3(side * 0.055, gy - 0.075, -0.12)
        );
        brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(trunkLink, 4, 0.003, 4, false), nerveThinMaterial));
      }
    }

    // Phrenic Nerve (C3-C5 to diaphragm)
    const phrenicCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.09, 1.05, 0.02),
      new THREE.Vector3(side * 0.12, 0.70, 0.08),
      new THREE.Vector3(side * 0.14, 0.40, 0.06),
      new THREE.Vector3(side * 0.12, 0.16, 0.04)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(phrenicCurve, 12, 0.004, 5, false), nerveMaterial));
  });

  // ── G. BRACHIAL PLEXUS & ARM/HAND NERVES DOWN TO EVERY FINGER ──
  [-1, 1].forEach((side) => {
    // 1. Musculocutaneous Nerve
    const musculoCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.22, 0.82, 0.02),
      new THREE.Vector3(side * 0.35, 0.65, 0.06),
      new THREE.Vector3(side * 0.40, 0.42, 0.05),
      new THREE.Vector3(side * 0.42, 0.25, 0.04)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(musculoCurve, 10, 0.006, 5, false), nerveMaterial));

    // 2. Radial Nerve (Spiral groove to posterior forearm & thumb dorsum)
    const radialCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.22, 0.80, -0.02),
      new THREE.Vector3(side * 0.38, 0.60, -0.04),
      new THREE.Vector3(side * 0.44, 0.28, -0.02),
      new THREE.Vector3(side * 0.46, -0.08, 0.02)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(radialCurve, 14, 0.007, 6, false), nerveMaterial));

    // 3. Median Nerve (Main anterior nerve to carpal tunnel & Digits I-III)
    const medianCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.22, 0.80, 0.02),
      new THREE.Vector3(side * 0.38, 0.52, 0.03),
      new THREE.Vector3(side * 0.43, 0.18, 0.03),
      new THREE.Vector3(side * 0.45, -0.15, 0.02)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(medianCurve, 14, 0.008, 6, false), nerveMaterial));

    // 4. Ulnar Nerve (Funny bone around medial epicondyle to Digits IV-V)
    const ulnarCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.22, 0.78, -0.01),
      new THREE.Vector3(side * 0.36, 0.48, -0.03),
      new THREE.Vector3(side * 0.42, 0.16, -0.02),
      new THREE.Vector3(side * 0.44, -0.15, 0.01)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(ulnarCurve, 14, 0.007, 6, false), nerveMaterial));

    // 5. Palmar Digital Nerves for ALL 5 Fingers
    for (let f = 0; f < 5; f++) {
      const fingerCurve = new THREE.LineCurve3(
        new THREE.Vector3(side * 0.45, -0.15, 0.02),
        new THREE.Vector3(side * (0.43 + f * 0.014), -0.27, 0.02 + (f - 2) * 0.008)
      );
      brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(fingerCurve, 6, 0.003, 4, false), nerveThinMaterial));
    }
  });

  // ── H. INTERCOSTAL NERVES (12 Rib Pairs) ──
  for (let r = 0; r < 12; r++) {
    const y = 0.88 - r * 0.068;
    const ribR = 0.30 + Math.sin((r / 11) * Math.PI) * 0.12;
    [-1, 1].forEach((side) => {
      const interCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, y, -0.15),
        new THREE.Vector3(side * (ribR * 0.8), y - 0.02, -0.04),
        new THREE.Vector3(side * (ribR * 0.35), y - 0.04, 0.20)
      );
      brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(interCurve, 10, 0.0035, 4, false), nerveThinMaterial));
    });
  }

  // ── I. LUMBOSACRAL PLEXUS, SCIATIC & LEG NERVES DOWN TO EVERY TOE ──
  [-1, 1].forEach((side) => {
    // Massive Sciatic Nerve Trunk (Thickest nerve in human body)
    const sciaticCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.08, -0.62, -0.14),
      new THREE.Vector3(side * 0.14, -0.85, -0.08),
      new THREE.Vector3(side * 0.16, -1.25, -0.06),
      new THREE.Vector3(side * 0.16, -1.65, -0.05) // Popliteal fossa
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(sciaticCurve, 16, 0.011, 8, false), nerveMaterial));

    // Femoral Nerve (Anterior thigh)
    const femoralCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.08, -0.58, -0.02),
      new THREE.Vector3(side * 0.14, -0.90, 0.06),
      new THREE.Vector3(side * 0.16, -1.30, 0.05),
      new THREE.Vector3(side * 0.16, -1.65, 0.03)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(femoralCurve, 14, 0.0075, 6, false), nerveMaterial));

    // Saphenous Nerve (Descending along medial leg to medial malleolus)
    const saphenousCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.16, -1.65, 0.03),
      new THREE.Vector3(side * 0.15, -1.95, 0.03),
      new THREE.Vector3(side * 0.15, -2.30, 0.03),
      new THREE.Vector3(side * 0.15, -2.50, 0.05)
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(saphenousCurve, 12, 0.004, 5, false), nerveThinMaterial));

    // Tibial Nerve (Calf to plantar foot)
    const tibialCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.16, -1.65, -0.05),
      new THREE.Vector3(side * 0.17, -2.00, -0.04),
      new THREE.Vector3(side * 0.17, -2.35, -0.02),
      new THREE.Vector3(side * 0.17, -2.52, 0.06) // Medial ankle
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tibialCurve, 14, 0.0075, 6, false), nerveMaterial));

    // Common Peroneal (Fibular) Nerve (Circling fibular neck to dorsum)
    const peronealCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.16, -1.65, -0.05),
      new THREE.Vector3(side * 0.22, -1.82, -0.01),
      new THREE.Vector3(side * 0.20, -2.25, 0.03),
      new THREE.Vector3(side * 0.17, -2.52, 0.10) // Dorsum foot
    );
    brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(peronealCurve, 14, 0.006, 6, false), nerveMaterial));

    // Digital Nerves in all 5 Toes
    for (let toe = 0; toe < 5; toe++) {
      const toeCurve = new THREE.LineCurve3(
        new THREE.Vector3(side * 0.17, -2.52, 0.10),
        new THREE.Vector3(side * (0.15 + toe * 0.014), -2.54, 0.22)
      );
      brainGroup.add(new THREE.Mesh(new THREE.TubeGeometry(toeCurve, 4, 0.003, 4, false), nerveThinMaterial));
    }
  });

  nervousGroup.add(brainGroup);

  return { group: nervousGroup, brainMesh: brainGroup, eyesMesh: eyesGroup };
}

/* ─────────────────────────────────────────────────────────────
   2. COMPLETE CARDIOVASCULAR VASCULAR TREE
   (4-Chambered Heart, Aortic Arch, Carotids, Jugulars,
    Brachials, Femorals, Venous Return, Flow Particles)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteCardiovascularSystem(): {
  group: THREE.Group;
  heartMesh: THREE.Group;
  bloodParticles: THREE.Points;
} {
  const cardioGroup = new THREE.Group();
  cardioGroup.name = 'cardiovascular';

  const heartGroup = new THREE.Group();
  heartGroup.name = 'heart';

  // Ventricles & Atria
  const ventGeo = new THREE.DodecahedronGeometry(0.18, 2);
  ventGeo.scale(0.85, 1.15, 0.8);
  const ventricles = new THREE.Mesh(ventGeo, arterialMaterial);
  heartGroup.add(ventricles);

  const atrL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), arterialMaterial);
  atrL.position.set(-0.08, 0.15, 0);
  heartGroup.add(atrL);

  const atrR = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), venousMaterial);
  atrR.position.set(0.08, 0.15, 0);
  heartGroup.add(atrR);

  // Ascending Aorta & Arch
  const aorta = new THREE.Mesh(
    new THREE.TorusGeometry(0.10, 0.035, 12, 24, Math.PI * 0.85),
    arterialMaterial
  );
  aorta.position.set(-0.02, 0.22, 0);
  aorta.rotation.z = -0.2;
  heartGroup.add(aorta);

  // Brachiocephalic, Left Common Carotid, Left Subclavian arteries from Arch
  [-0.05, 0, 0.05].forEach((ax, idx) => {
    const archBranch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.010, 0.012, 0.08, 8),
      arterialMaterial
    );
    archBranch.position.set(ax, 0.32, 0);
    archBranch.rotation.z = (idx - 1) * -0.2;
    heartGroup.add(archBranch);
  });

  // Descending Thoracic & Abdominal Aorta
  const descAorta = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.020, 0.95, 12),
    arterialMaterial
  );
  descAorta.position.set(0.02, -0.32, -0.10);
  heartGroup.add(descAorta);

  // Vena Cava Network
  const svc = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.020, 0.28, 10), venousMaterial);
  svc.position.set(0.10, 0.28, -0.02);
  heartGroup.add(svc);

  const ivc = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.020, 0.85, 10), venousMaterial);
  ivc.position.set(0.08, -0.30, -0.08);
  heartGroup.add(ivc);

  // Coronary Arteries (Left anterior descending & right coronary)
  const coronary = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.009, 8, 24, Math.PI * 1.5),
    arterialMaterial
  );
  coronary.rotation.x = Math.PI * 0.35;
  coronary.rotation.y = Math.PI * 0.2;
  heartGroup.add(coronary);

  heartGroup.position.set(-0.08, 0.48, 0.12);
  cardioGroup.add(heartGroup);

  // ── A. CAROTID ARTERIES & JUGULAR VEINS (Ascending to Skull) ──
  [-1, 1].forEach((side) => {
    // Common Carotid Artery (Red)
    const carotidCurve = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.04, 0.80, 0.08),
      new THREE.Vector3(side * 0.07, 1.35, 0.05)
    );
    cardioGroup.add(new THREE.Mesh(new THREE.TubeGeometry(carotidCurve, 8, 0.010, 6, false), arterialMaterial));

    // Internal Jugular Vein (Blue)
    const jugularCurve = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.07, 0.78, 0.06),
      new THREE.Vector3(side * 0.10, 1.32, 0.04)
    );
    cardioGroup.add(new THREE.Mesh(new THREE.TubeGeometry(jugularCurve, 8, 0.012, 6, false), venousMaterial));
  });

  // ── B. SUBCLAVIAN, BRACHIAL & RADIAL ARTERIES/VEINS (Arms to Hands) ──
  [-1, 1].forEach((side) => {
    // Brachial Artery
    const brachialCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.10, 0.75, 0.06),
      new THREE.Vector3(side * 0.35, 0.68, 0.02),
      new THREE.Vector3(side * 0.42, 0.35, 0.02),
      new THREE.Vector3(side * 0.45, -0.12, 0.02)
    );
    cardioGroup.add(new THREE.Mesh(new THREE.TubeGeometry(brachialCurve, 14, 0.008, 6, false), arterialMaterial));

    // Basilic & Cephalic Veins
    const veinCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.12, 0.75, 0.04),
      new THREE.Vector3(side * 0.37, 0.68, 0.01),
      new THREE.Vector3(side * 0.44, 0.35, 0.01),
      new THREE.Vector3(side * 0.46, -0.12, 0.01)
    );
    cardioGroup.add(new THREE.Mesh(new THREE.TubeGeometry(veinCurve, 14, 0.009, 6, false), venousMaterial));

    // Palmar Arterial Arch in Palm
    const palmarArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.025, 0.004, 6, 12, Math.PI),
      arterialMaterial
    );
    palmarArch.position.set(side * 0.45, -0.16, 0.02);
    cardioGroup.add(palmarArch);
  });

  // ── C. RENAL & MESENTERIC VISCERAL VESSELS ──
  [-1, 1].forEach((side) => {
    const renalArt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.14, 8),
      arterialMaterial
    );
    renalArt.position.set(side * 0.12, -0.06, -0.08);
    renalArt.rotation.z = side * Math.PI * 0.5;
    cardioGroup.add(renalArt);

    const renalVein = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.14, 8),
      venousMaterial
    );
    renalVein.position.set(side * 0.12, -0.04, -0.06);
    renalVein.rotation.z = side * Math.PI * 0.5;
    cardioGroup.add(renalVein);
  });

  // ── D. ILIAC, FEMORAL & TIBIAL ARTERIES/VEINS (Legs to Feet) ──
  [-1, 1].forEach((side) => {
    // Femoral Artery (Red)
    const femoralCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.04, -0.65, -0.06),
      new THREE.Vector3(side * 0.12, -1.05, 0.02),
      new THREE.Vector3(side * 0.15, -1.55, 0.01),
      new THREE.Vector3(side * 0.16, -2.45, 0.04)
    );
    cardioGroup.add(new THREE.Mesh(new THREE.TubeGeometry(femoralCurve, 16, 0.010, 6, false), arterialMaterial));

    // Femoral Vein (Blue)
    const femVeinCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.06, -0.65, -0.08),
      new THREE.Vector3(side * 0.14, -1.05, 0.00),
      new THREE.Vector3(side * 0.17, -1.55, -0.01),
      new THREE.Vector3(side * 0.18, -2.45, 0.02)
    );
    cardioGroup.add(new THREE.Mesh(new THREE.TubeGeometry(femVeinCurve, 16, 0.011, 6, false), venousMaterial));

    // Plantar Arterial Arch in Foot
    const plantarArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.025, 0.004, 6, 12, Math.PI),
      arterialMaterial
    );
    plantarArch.position.set(side * 0.17, -2.52, 0.12);
    cardioGroup.add(plantarArch);
  });

  // Circulating Blood Pulse Particles
  const pCount = 280;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const t = (i / pCount) * Math.PI * 2;
    const r = 0.08 + Math.sin(t * 3) * 0.04;
    pPos[i * 3] = Math.cos(t) * r;
    pPos[i * 3 + 1] = ((i / pCount) - 0.5) * 3.6;
    pPos[i * 3 + 2] = Math.sin(t) * r;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xC52848,
    size: 0.038,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
  });
  const bloodPoints = new THREE.Points(pGeo, pMat);
  cardioGroup.add(bloodPoints);

  return { group: cardioGroup, heartMesh: heartGroup, bloodParticles: bloodPoints };
}

/* ─────────────────────────────────────────────────────────────
   3. COMPLETE BIOLOGICALLY REALISTIC SKELETON
   (Sculpted Skull with Orbits & Sutures, Maxilla, Mandible with Chin,
    Individual White Teeth, 24 Segment Vertebral Column with Discs,
    Sacrum & Coccyx, S-Curved Clavicles, Scapulae with Spines,
    12-Rib Anatomical Cage with Costal Cartilages & Sternum,
    Curved Iliac Pelvic Girdle, Dual-Bone Forearms & Lower Legs,
    Carpals/Metacarpals/Phalanges down to all fingers & toes)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteSkeletalSystem(): THREE.Group {
  const skeletalGroup = new THREE.Group();
  skeletalGroup.name = 'skeletal';

  // ═════════════════════════════════════════════════════════════
  //  A. ANATOMICAL HUMAN SKULL (Cranium & Facial Skeleton)
  // ═════════════════════════════════════════════════════════════
  const skullGroup = new THREE.Group();
  skullGroup.name = 'skull';

  // 1. Neurocranium (Frontal, Parietal, Temporal, Occipital Bones)
  const craniumGeo = new THREE.SphereGeometry(0.24, 32, 32);
  // Sculpt the cranium: flatter occiput, supraorbital arch, temporal flattening
  const cPos = craniumGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    let x = cPos.getX(i);
    let y = cPos.getY(i);
    let z = cPos.getZ(i);
    // Flatter temporal sides
    x *= 0.88;
    // Forehead curvature forward
    if (y > 0 && z > 0) z *= 1.10;
    // Posterior occipital bulge
    if (z < 0) z *= 1.05;
    cPos.setXYZ(i, x, y, z);
  }
  craniumGeo.computeVertexNormals();

  const cranium = new THREE.Mesh(craniumGeo, boneMaterial);
  cranium.position.set(0, 1.58, 0.02);
  skullGroup.add(cranium);

  // 2. Coronal and Sagittal Suture Grooves (Delicate anatomical lines)
  const sutureMat = new THREE.MeshBasicMaterial({ color: 0x968B7C });
  const coronalCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.19, 1.56, 0.04),
    new THREE.Vector3(0, 1.82, 0.06),
    new THREE.Vector3(0.19, 1.56, 0.04)
  );
  skullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(coronalCurve, 16, 0.0025, 4, false), sutureMat));

  const sagittalCurve = new THREE.LineCurve3(
    new THREE.Vector3(0, 1.82, 0.06),
    new THREE.Vector3(0, 1.52, -0.22)
  );
  skullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(sagittalCurve, 12, 0.0025, 4, false), sutureMat));

  // 3. Supraorbital Ridges (Brow Ridge)
  [-1, 1].forEach((side) => {
    const browCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(side * 0.015, 1.52, 0.22),
      new THREE.Vector3(side * 0.095, 1.54, 0.23),
      new THREE.Vector3(side * 0.16, 1.49, 0.18)
    );
    skullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(browCurve, 10, 0.012, 6, false), boneMaterial));
  });

  // 4. Bony Orbital Sockets (Deep hollow cavities framing the eyes)
  [-0.095, 0.095].forEach((eyeX) => {
    // Orbital Rim (Torus opening)
    const orbitRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.012, 10, 24),
      boneMaterial
    );
    orbitRim.scale.set(0.95, 1.15, 0.8);
    orbitRim.position.set(eyeX, 1.48, 0.20);
    skullGroup.add(orbitRim);

    // Deep orbital cone
    const orbitCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.052, 0.10, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x241C1A, roughness: 0.8 })
    );
    orbitCone.position.set(eyeX, 1.48, 0.14);
    orbitCone.rotation.x = Math.PI * 0.5;
    skullGroup.add(orbitCone);
  });

  // 5. Nasal Bridge & Piriform Aperture (Nose Cavity & Septum)
  const nasalBridge = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.075, 0.035), boneMaterial);
  nasalBridge.position.set(0, 1.44, 0.24);
  nasalBridge.rotation.x = 0.22;
  skullGroup.add(nasalBridge);

  // Piriform aperture rim
  const piriformRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.026, 0.007, 8, 16, Math.PI * 1.8),
    boneMaterial
  );
  piriformRim.rotation.z = Math.PI * 0.1;
  piriformRim.position.set(0, 1.38, 0.23);
  skullGroup.add(piriformRim);

  // Nasal Septum (Ethmoid & Vomer)
  const nasalSeptum = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.05, 0.04), boneMaterial);
  nasalSeptum.position.set(0, 1.38, 0.21);
  skullGroup.add(nasalSeptum);

  // 6. Zygomatic Bones & Arches (Cheekbones arching to temporal bones)
  [-1, 1].forEach((side) => {
    const zygo = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.04, 0.04), boneMaterial);
    zygo.position.set(side * 0.16, 1.44, 0.18);
    skullGroup.add(zygo);

    // Zygomatic Arch bridging to ear canal
    const zygoArchCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(side * 0.16, 1.44, 0.18),
      new THREE.Vector3(side * 0.18, 1.43, 0.08),
      new THREE.Vector3(side * 0.16, 1.43, -0.02)
    );
    skullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(zygoArchCurve, 8, 0.009, 6, false), boneMaterial));

    // Mastoid Process behind ear
    const mastoid = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.04, 8), boneMaterial);
    mastoid.rotation.x = Math.PI;
    mastoid.position.set(side * 0.15, 1.40, -0.06);
    skullGroup.add(mastoid);
  });

  // 7. Maxilla (Upper Jaw) & Upper Dental Arch
  const maxilla = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.065, 0.08), boneMaterial);
  maxilla.position.set(0, 1.34, 0.20);
  skullGroup.add(maxilla);

  // Upper Individual Teeth (Incisors, Canines, Premolars, Molars)
  const toothCount = 14;
  for (let t = 0; t < toothCount; t++) {
    const angle = ((t - (toothCount - 1) / 2) / (toothCount - 1)) * Math.PI * 0.75;
    const tx = Math.sin(angle) * 0.062;
    const tz = 0.20 + Math.cos(angle) * 0.045;
    const isMolar = t < 2 || t > toothCount - 3;
    const toothGeo = new THREE.CylinderGeometry(
      isMolar ? 0.007 : 0.005,
      isMolar ? 0.006 : 0.004,
      0.016,
      8
    );
    const tooth = new THREE.Mesh(toothGeo, teethMaterial);
    tooth.position.set(tx, 1.305, tz);
    skullGroup.add(tooth);
  }

  // 8. Mandible (Lower Jaw with Chin, Angle of Jaw, Ramus & Condyles)
  const mandibleGroup = new THREE.Group();
  mandibleGroup.name = 'mandible';

  // Horseshoe mandibular body
  const mandBodyCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.11, 1.25, 0.08),
    new THREE.Vector3(0, 1.23, 0.28), // Chin apex
    new THREE.Vector3(0.11, 1.25, 0.08)
  );
  mandibleGroup.add(new THREE.Mesh(new THREE.TubeGeometry(mandBodyCurve, 16, 0.016, 8, false), boneMaterial));

  // Chin / Mental Protuberance
  const chin = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.035, 0.025), boneMaterial);
  chin.position.set(0, 1.23, 0.25);
  mandibleGroup.add(chin);

  // Bilateral Ascending Mandibular Rami & Condyles (TMJ Articulation)
  [-1, 1].forEach((side) => {
    // Ramus (Vertical jaw branch)
    const ramus = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.12, 0.032), boneMaterial);
    ramus.position.set(side * 0.12, 1.32, 0.06);
    ramus.rotation.x = -0.15;
    mandibleGroup.add(ramus);

    // Mandibular Condyle (Smooth ball articulating into temporal fossa)
    const condyle = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), boneMaterial);
    condyle.scale.set(1.2, 0.8, 0.9);
    condyle.position.set(side * 0.12, 1.41, 0.04);
    mandibleGroup.add(condyle);

    // Coronoid Process (Anterior jaw projection)
    const coronoid = new THREE.Mesh(new THREE.ConeGeometry(0.010, 0.035, 6), boneMaterial);
    coronoid.position.set(side * 0.12, 1.38, 0.10);
    mandibleGroup.add(coronoid);
  });

  // Lower Individual Teeth
  for (let t = 0; t < toothCount; t++) {
    const angle = ((t - (toothCount - 1) / 2) / (toothCount - 1)) * Math.PI * 0.72;
    const tx = Math.sin(angle) * 0.058;
    const tz = 0.20 + Math.cos(angle) * 0.042;
    const isMolar = t < 2 || t > toothCount - 3;
    const toothGeo = new THREE.CylinderGeometry(
      isMolar ? 0.007 : 0.005,
      isMolar ? 0.006 : 0.004,
      0.016,
      8
    );
    const tooth = new THREE.Mesh(toothGeo, teethMaterial);
    tooth.position.set(tx, 1.265, tz);
    mandibleGroup.add(tooth);
  }

  skullGroup.add(mandibleGroup);
  skeletalGroup.add(skullGroup);

  // ═════════════════════════════════════════════════════════════
  //  B. VERTEBRAL COLUMN (33 Segments with Intervertebral Discs)
  //  Natural Spinal Curvatures: Cervical Lordosis, Thoracic Kyphosis,
  //  Lumbar Lordosis, Sacral Kyphosis
  // ═════════════════════════════════════════════════════════════
  for (let i = 0; i < 24; i++) {
    const y = 1.08 - i * 0.070;
    // Calculate biological sagittal spinal curvature (S-curve)
    let zOffset = -0.15;
    if (i < 7) {
      // Cervical Lordosis (forward curve)
      zOffset += Math.sin((i / 7) * Math.PI) * 0.03;
    } else if (i < 19) {
      // Thoracic Kyphosis (backward curve)
      zOffset -= Math.sin(((i - 7) / 12) * Math.PI) * 0.04;
    } else {
      // Lumbar Lordosis (forward curve)
      zOffset += Math.sin(((i - 19) / 5) * Math.PI) * 0.045;
    }

    // Vertebral body size increases down the column
    const bodyR = 0.035 + (i / 24) * 0.022;
    const vertBody = new THREE.Mesh(
      new THREE.CylinderGeometry(bodyR, bodyR * 1.05, 0.042, 14),
      boneMaterial
    );
    vertBody.position.set(0, y, zOffset);
    skeletalGroup.add(vertBody);

    // Spinous process projecting posteriorly
    const spinous = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.065, 6), boneMaterial);
    spinous.position.set(0, y, zOffset - bodyR - 0.03);
    spinous.rotation.x = Math.PI * 0.45;
    skeletalGroup.add(spinous);

    // Transverse processes projecting laterally
    [-1, 1].forEach((side) => {
      const tp = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, 0.02), boneMaterial);
      tp.position.set(side * (bodyR + 0.02), y, zOffset - 0.01);
      skeletalGroup.add(tp);
    });

    // Annulus Fibrosus Fibrocartilage Disc
    if (i < 23) {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(bodyR * 1.02, bodyR * 1.02, 0.022, 14),
        cartilageMaterial
      );
      disc.position.set(0, y - 0.034, zOffset);
      skeletalGroup.add(disc);
    }
  }

  // Sacrum (5 Fused Vertebrae with Sacral Foramina) & Coccyx
  const sacrumGeo = new THREE.ConeGeometry(0.08, 0.22, 10);
  sacrumGeo.scale(1.2, 1.0, 0.6);
  const sacrum = new THREE.Mesh(sacrumGeo, boneMaterial);
  sacrum.rotation.x = Math.PI * 0.88;
  sacrum.position.set(0, -0.72, -0.15);
  skeletalGroup.add(sacrum);

  // Anterior Sacral Foramina (Bilateral nerve exit holes)
  for (let sf = 0; sf < 4; sf++) {
    [-1, 1].forEach((side) => {
      const foramina = new THREE.Mesh(
        new THREE.SphereGeometry(0.005, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0x30232D })
      );
      foramina.position.set(side * 0.028, -0.65 - sf * 0.035, -0.13);
      skeletalGroup.add(foramina);
    });
  }

  // Coccyx (Tailbone)
  const coccyx = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.07, 6), boneMaterial);
  coccyx.rotation.x = Math.PI * 0.75;
  coccyx.position.set(0, -0.86, -0.13);
  skeletalGroup.add(coccyx);

  // ═════════════════════════════════════════════════════════════
  //  C. THORACIC RIBCAGE (12 Rib Pairs, Costal Cartilages, Sternum)
  // ═════════════════════════════════════════════════════════════
  for (let i = 0; i < 12; i++) {
    const y = 0.88 - i * 0.068;
    const ribR = 0.30 + Math.sin((i / 11) * Math.PI) * 0.12;
    const tube = 0.012 + (i < 7 ? 0.003 : 0);
    const arc = i < 7 ? Math.PI * 1.45 : i < 10 ? Math.PI * 1.3 : Math.PI * 0.9; // Floating ribs

    [-1, 1].forEach((side) => {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(ribR, tube, 8, 28, arc), boneMaterial);
      rib.position.set(0, y, -0.04);
      rib.rotation.x = Math.PI * 0.5;
      rib.rotation.z = side === -1 ? Math.PI * 0.72 : -Math.PI * 0.72 + Math.PI;
      rib.scale.set(0.72, 1.0, 0.58);
      skeletalGroup.add(rib);

      // Costal Cartilage attaching Ribs 1-10 to Sternum
      if (i < 10) {
        const cartCurve = new THREE.LineCurve3(
          new THREE.Vector3(side * (ribR * 0.42), y - 0.03, 0.18),
          new THREE.Vector3(side * 0.04, y - (i < 7 ? 0.01 : 0.05), 0.22)
        );
        skeletalGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cartCurve, 6, 0.010, 6, false), cartilageMaterial));
      }
    });
  }

  // Sternum: Manubrium, Body, and Xiphoid Process
  const sternumGroup = new THREE.Group();
  // Manubrium with jugular notch
  const manubrium = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.024), boneMaterial);
  manubrium.position.set(0, 0.88, 0.22);
  sternumGroup.add(manubrium);

  // Sternal Angle (Angle of Louis) & Sternal Body
  const sternalBody = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.38, 0.022), boneMaterial);
  sternalBody.position.set(0, 0.65, 0.22);
  sternumGroup.add(sternalBody);

  // Xiphoid Process (Cartilaginous tip)
  const xiphoid = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.065, 6), cartilageMaterial);
  xiphoid.position.set(0, 0.42, 0.21);
  sternumGroup.add(xiphoid);

  skeletalGroup.add(sternumGroup);

  // Clavicles with Natural Anatomical S-Curve
  [-1, 1].forEach((side) => {
    const clavCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.04, 0.96, 0.21),   // Sternal end
      new THREE.Vector3(side * 0.14, 0.98, 0.22),   // Anterior convex curve
      new THREE.Vector3(side * 0.26, 0.97, 0.14),   // Posterior concave curve
      new THREE.Vector3(side * 0.36, 0.96, 0.08)    // Acromial end
    );
    skeletalGroup.add(new THREE.Mesh(new THREE.TubeGeometry(clavCurve, 14, 0.014, 8, false), boneMaterial));
  });

  // Scapulae with Triangular Body, Acromion & Spine of Scapula
  [-1, 1].forEach((side) => {
    // Triangular Scapular Blade
    const scapGeo = new THREE.BufferGeometry();
    const scapVertices = new Float32Array([
      side * 0.12, 0.95, -0.16, // Superior angle
      side * 0.34, 0.92, -0.12, // Acromion / Glenoid
      side * 0.16, 0.68, -0.16, // Inferior angle
    ]);
    scapGeo.setAttribute('position', new THREE.BufferAttribute(scapVertices, 3));
    scapGeo.computeVertexNormals();
    const scapula = new THREE.Mesh(scapGeo, boneMaterial);
    skeletalGroup.add(scapula);

    // Spine of Scapula (Thick ridge ending in acromion)
    const spineCurve = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.14, 0.88, -0.17),
      new THREE.Vector3(side * 0.35, 0.94, -0.10)
    );
    skeletalGroup.add(new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 8, 0.012, 6, false), boneMaterial));

    // Coracoid Process (Anterior hook)
    const coracoid = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 6), boneMaterial);
    coracoid.position.set(side * 0.32, 0.94, 0.05);
    coracoid.rotation.x = Math.PI * 0.4;
    skeletalGroup.add(coracoid);
  });

  // ═════════════════════════════════════════════════════════════
  //  D. PELVIC GIRDLE (Anatomical Ilium, Ischium, Pubic Symphysis)
  // ═════════════════════════════════════════════════════════════
  [-1, 1].forEach((side) => {
    // Iliac Blade & Iliac Crest (Curved anatomical wing)
    const iliumGeo = new THREE.TorusGeometry(0.20, 0.042, 8, 20, Math.PI * 0.7);
    const ilium = new THREE.Mesh(iliumGeo, boneMaterial);
    ilium.position.set(side * 0.12, -0.60, -0.04);
    ilium.rotation.x = Math.PI * 0.25;
    ilium.rotation.z = side === -1 ? Math.PI * 0.45 : -Math.PI * 0.45 + Math.PI;
    ilium.scale.set(0.9, 1.2, 0.7);
    skeletalGroup.add(ilium);

    // Anterior Superior Iliac Spine (ASIS landmark)
    const asis = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), boneMaterial);
    asis.position.set(side * 0.24, -0.56, 0.08);
    skeletalGroup.add(asis);

    // Ischium & Ischial Tuberosity (Weight-bearing bone)
    const ischium = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.12, 0.04), boneMaterial);
    ischium.position.set(side * 0.14, -0.78, -0.08);
    skeletalGroup.add(ischium);

    // Acetabulum (Deep spherical hip joint socket)
    const acetabulum = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      boneMaterial
    );
    acetabulum.position.set(side * 0.16, -0.72, -0.01);
    acetabulum.rotation.z = side * -Math.PI * 0.5;
    skeletalGroup.add(acetabulum);

    // Pubic Ramus
    const pubis = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.014, 0.16, 8), boneMaterial);
    pubis.position.set(side * 0.08, -0.74, 0.06);
    pubis.rotation.z = side * -0.6;
    skeletalGroup.add(pubis);
  });

  // Pubic Symphysis (Central Cartilaginous Joint)
  const symphysis = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.045, 0.030), cartilageMaterial);
  symphysis.position.set(0, -0.76, 0.08);
  skeletalGroup.add(symphysis);

  // ═════════════════════════════════════════════════════════════
  //  E. UPPER LIMBS (Humerus, DUAL FOREARM Radius & Ulna, Hands)
  // ═════════════════════════════════════════════════════════════
  [-1, 1].forEach((side) => {
    // 1. Humerus (Humeral Head, Shaft, Medial/Lateral Epicondyles)
    const humGroup = new THREE.Group();
    // Rounded Humeral Head
    const humHead = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 12), boneMaterial);
    humHead.position.set(0, 0.28, 0);
    humGroup.add(humHead);

    // Humerus Shaft
    const humShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.020, 0.52, 10), boneMaterial);
    humGroup.add(humShaft);

    // Distal Epicondyles at Elbow
    const humEpicondyles = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.035, 0.032), boneMaterial);
    humEpicondyles.position.set(0, -0.26, 0);
    humGroup.add(humEpicondyles);

    humGroup.position.set(side * 0.42, 0.68, 0.02);
    humGroup.rotation.z = side * 0.08;
    skeletalGroup.add(humGroup);

    // 2. Forearm: TWO DISTINCT BONES (Radius & Ulna)
    // Radius (Lateral bone with round head and styloid)
    const rad = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.48, 8), boneMaterial);
    rad.position.set(side * 0.47, 0.16, 0.03);
    skeletalGroup.add(rad);

    // Ulna (Medial bone with Olecranon elbow process)
    const ulnaGroup = new THREE.Group();
    const olecranon = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.035, 0.032), boneMaterial);
    olecranon.position.set(0, 0.24, -0.01);
    ulnaGroup.add(olecranon);

    const ulnaShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.48, 8), boneMaterial);
    ulnaGroup.add(ulnaShaft);

    ulnaGroup.position.set(side * 0.43, 0.16, 0.01);
    skeletalGroup.add(ulnaGroup);

    // 3. Carpal Bones (Wrist Cluster: Scaphoid, Lunate, Capitate, etc.)
    const carpalCluster = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.035, 0.025), boneMaterial);
    carpalCluster.position.set(side * 0.45, -0.10, 0.02);
    skeletalGroup.add(carpalCluster);

    // 4. Five Metacarpal Bones
    for (let m = 0; m < 5; m++) {
      const meta = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.006, 0.065, 6), boneMaterial);
      meta.position.set(side * (0.43 + m * 0.012), -0.15, 0.02 + (m - 2) * 0.005);
      skeletalGroup.add(meta);

      // Phalanges for all 5 fingers (Proximal, Middle, Distal)
      const phalanxCount = m === 0 ? 2 : 3; // Thumb has 2
      for (let p = 0; p < phalanxCount; p++) {
        const phalanx = new THREE.Mesh(
          new THREE.CylinderGeometry(0.0055 - p * 0.001, 0.0045 - p * 0.001, 0.030, 6),
          boneMaterial
        );
        phalanx.position.set(side * (0.43 + m * 0.012), -0.19 - p * 0.032, 0.02 + (m - 2) * 0.005);
        skeletalGroup.add(phalanx);
      }
    }
  });

  // ═════════════════════════════════════════════════════════════
  //  F. LOWER LIMBS (Femurs with Neck & Trochanters, Patellae,
  //     DUAL LOWER LEG Tibia & Fibula, Tarsals, Metatarsals, Toes)
  // ═════════════════════════════════════════════════════════════
  [-1, 1].forEach((side) => {
    // 1. Femur
    const femGroup = new THREE.Group();
    // Spherical Femoral Head articulating into acetabulum
    const femHead = new THREE.Mesh(new THREE.SphereGeometry(0.038, 14, 14), boneMaterial);
    femHead.position.set(side * -0.04, 0.38, 0);
    femGroup.add(femHead);

    // Angled Femoral Neck (~125° angle of inclination)
    const femNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.08, 8), boneMaterial);
    femNeck.position.set(side * -0.02, 0.35, 0);
    femNeck.rotation.z = side * 0.55;
    femGroup.add(femNeck);

    // Greater Trochanter (Prominent lateral hip prominence)
    const trochanter = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.045, 0.035), boneMaterial);
    trochanter.position.set(side * 0.03, 0.34, 0);
    femGroup.add(trochanter);

    // Bowed Femoral Shaft
    const femShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.72, 12), boneMaterial);
    femGroup.add(femShaft);

    // Massive Medial & Lateral Femoral Condyles at Knee
    [-0.025, 0.025].forEach((cx) => {
      const condyle = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), boneMaterial);
      condyle.scale.set(0.9, 1.2, 1.1);
      condyle.position.set(cx, -0.36, -0.01);
      femGroup.add(condyle);
    });

    femGroup.position.set(side * 0.16, -1.25, 0.02);
    femGroup.rotation.z = side * 0.04;
    skeletalGroup.add(femGroup);

    // 2. Patella (Sesamoid Kneecap)
    const pat = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), boneMaterial);
    pat.scale.set(0.85, 1.1, 0.5);
    pat.position.set(side * 0.18, -1.68, 0.06);
    skeletalGroup.add(pat);

    // 3. Lower Leg: TWO DISTINCT BONES (Tibia & Fibula)
    // Tibia (Massive Shinbone with Tibial Plateau & Medial Malleolus)
    const tibGroup = new THREE.Group();
    // Tibial Plateau
    const plateau = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.035, 0.055), boneMaterial);
    plateau.position.set(0, 0.36, 0);
    tibGroup.add(plateau);

    // Tibial Shaft with sharp anterior crest
    const tibShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.024, 0.72, 10), boneMaterial);
    tibGroup.add(tibShaft);

    // Medial Malleolus (Inner ankle bone)
    const medialMalleolus = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.045, 0.035), boneMaterial);
    medialMalleolus.position.set(side * -0.018, -0.36, 0);
    tibGroup.add(medialMalleolus);

    tibGroup.position.set(side * 0.17, -2.10, 0.02);
    skeletalGroup.add(tibGroup);

    // Fibula (Slender lateral bone with head & Lateral Malleolus)
    const fibGroup = new THREE.Group();
    const fibShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 8), boneMaterial);
    fibGroup.add(fibShaft);

    // Lateral Malleolus (Outer ankle bone)
    const lateralMalleolus = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.045, 0.028), boneMaterial);
    lateralMalleolus.position.set(0, -0.36, 0);
    fibGroup.add(lateralMalleolus);

    fibGroup.position.set(side * 0.23, -2.10, 0.01);
    skeletalGroup.add(fibGroup);

    // 4. Foot: Calcaneus (Heel), Talus, Tarsals, 5 Metatarsals, All 10 Toes
    const footGroup = new THREE.Group();
    // Talus (Ankle Mortise Articulation)
    const talus = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 0.055), boneMaterial);
    talus.position.set(0, 0.03, 0);
    footGroup.add(talus);

    // Calcaneus (Projecting Heel Bone)
    const calcaneus = new THREE.Mesh(new THREE.BoxGeometry(0.050, 0.050, 0.11), boneMaterial);
    calcaneus.position.set(0, -0.01, -0.07);
    footGroup.add(calcaneus);

    // Navicular, Cuboid & Cuneiform Tarsals
    const tarsals = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.035, 0.06), boneMaterial);
    tarsals.position.set(0, 0.01, 0.06);
    footGroup.add(tarsals);

    // 5 Metatarsal Bones
    for (let mt = 0; mt < 5; mt++) {
      const metaT = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.007, 0.09, 6), boneMaterial);
      metaT.rotation.x = Math.PI * 0.48;
      metaT.position.set((mt - 2) * 0.014, -0.01, 0.12);
      footGroup.add(metaT);

      // Toe Phalanges
      const toePhalanges = mt === 0 ? 2 : 3;
      for (let tp = 0; tp < toePhalanges; tp++) {
        const toe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.006 - tp * 0.001, 0.005 - tp * 0.001, 0.024, 6),
          boneMaterial
        );
        toe.rotation.x = Math.PI * 0.5;
        toe.position.set((mt - 2) * 0.014, -0.02, 0.18 + tp * 0.024);
        footGroup.add(toe);
      }
    }

    footGroup.position.set(side * 0.18, -2.50, 0.04);
    skeletalGroup.add(footGroup);
  });

  return skeletalGroup;
}

/* ─────────────────────────────────────────────────────────────
   4. COMPLETE VISCERAL SYSTEM
   (Bilateral Lungs with Lobes & Trachea, Contoured Liver &
    Gallbladder, Stomach & Intestines, Endocrine Pancreas,
    Kidneys & Adrenals, Thyroid Gland)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteVisceralSystem(): {
  lungsGroup: THREE.Group;
  liverGroup: THREE.Group;
  stomachGroup: THREE.Group;
  pancreasGroup: THREE.Group;
  kidneyGroup: THREE.Group;
  thyroidGroup: THREE.Group;
} {
  // ── LUNGS & RESPIRATORY TREE ──
  const lungsGroup = new THREE.Group();
  lungsGroup.name = 'lungs';

  const lungMat = new THREE.MeshStandardMaterial({
    color: 0xE8AFBA,
    roughness: 0.45,
    transparent: true,
    opacity: 0.88,
    emissive: 0x481420,
    emissiveIntensity: 0.35,
  });

  // Left Lung (2 Lobes: Superior & Inferior with Cardiac Notch)
  const lungUpperL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), lungMat);
  lungUpperL.scale.set(0.65, 1.0, 0.55);
  lungUpperL.position.set(-0.28, 0.62, 0.05);
  lungsGroup.add(lungUpperL);

  const lungLowerL = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 20), lungMat);
  lungLowerL.scale.set(0.68, 1.1, 0.58);
  lungLowerL.position.set(-0.26, 0.35, 0.05);
  lungsGroup.add(lungLowerL);

  // Right Lung (3 Lobes: Superior, Middle, Inferior)
  const lungUpperR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), lungMat);
  lungUpperR.scale.set(0.68, 0.85, 0.55);
  lungUpperR.position.set(0.28, 0.68, 0.05);
  lungsGroup.add(lungUpperR);

  const lungMidR = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), lungMat);
  lungMidR.scale.set(0.65, 0.75, 0.52);
  lungMidR.position.set(0.30, 0.50, 0.05);
  lungsGroup.add(lungMidR);

  const lungLowerR = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 20), lungMat);
  lungLowerR.scale.set(0.72, 1.0, 0.58);
  lungLowerR.position.set(0.28, 0.30, 0.05);
  lungsGroup.add(lungLowerR);

  // Trachea with Cartilaginous Rings
  const trachMat = new THREE.MeshStandardMaterial({ color: 0xCFB8B8, roughness: 0.5 });
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.40, 12), trachMat);
  trachea.position.set(0, 0.90, 0.08);
  lungsGroup.add(trachea);

  // Bronchial Tree Y-Bifurcation into Left & Right Mainstem Bronchi
  const bronchGeo = new THREE.CylinderGeometry(0.018, 0.015, 0.20, 10);
  const bronchL = new THREE.Mesh(bronchGeo, trachMat);
  bronchL.position.set(-0.10, 0.72, 0.06);
  bronchL.rotation.z = 0.45;
  lungsGroup.add(bronchL);

  const bronchR = new THREE.Mesh(bronchGeo, trachMat);
  bronchR.position.set(0.10, 0.72, 0.06);
  bronchR.rotation.z = -0.45;
  lungsGroup.add(bronchR);

  // Muscular Diaphragm Dome
  const diaphMat = new THREE.MeshStandardMaterial({
    color: 0x8A243A,
    roughness: 0.5,
    transparent: true,
    opacity: 0.65,
  });
  const diaphragm = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.4),
    diaphMat
  );
  diaphragm.position.set(0, 0.16, 0.02);
  lungsGroup.add(diaphragm);

  // ── LIVER & BILIARY APPARATUS ──
  const liverGroup = new THREE.Group();
  liverGroup.name = 'liver';
  const liverMat = new THREE.MeshStandardMaterial({
    color: 0x8F2038,
    roughness: 0.35,
    metalness: 0.12,
    emissive: 0x3B101E,
    emissiveIntensity: 0.4,
  });

  const liverR = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 20), liverMat);
  liverR.scale.set(1.2, 0.5, 0.8);
  liverR.position.set(0.08, 0, 0);
  liverGroup.add(liverR);

  const liverL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), liverMat);
  liverL.scale.set(1.0, 0.45, 0.7);
  liverL.position.set(-0.18, 0.02, 0);
  liverGroup.add(liverL);

  // Emerald Gallbladder with Cystic Duct
  const gbMat = new THREE.MeshStandardMaterial({ color: 0x3D8B68, roughness: 0.35 });
  const gb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), gbMat);
  gb.scale.set(0.7, 1.3, 0.7);
  gb.position.set(0.15, -0.08, 0.10);
  liverGroup.add(gb);

  // ── STOMACH & INTESTINAL TRACT ──
  const stomachGroup = new THREE.Group();
  stomachGroup.name = 'stomach';
  const stomMat = new THREE.MeshStandardMaterial({
    color: 0xBE7A82,
    roughness: 0.38,
    metalness: 0.08,
    emissive: 0x48141F,
    emissiveIntensity: 0.35,
  });

  // J-shaped stomach (Fundus, Greater Curvature, Pylorus)
  const stomCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.06, 0.22, 0.08),
    new THREE.Vector3(-0.24, 0.12, 0.12),
    new THREE.Vector3(-0.20, -0.15, 0.14),
    new THREE.Vector3(-0.04, -0.18, 0.12)
  );
  stomachGroup.add(new THREE.Mesh(new THREE.TubeGeometry(stomCurve, 16, 0.085, 12, false), stomMat));

  // Small Intestinal Loops (Jejunum & Ileum convoluted coils)
  const bowelMat = new THREE.MeshStandardMaterial({ color: 0xD4A0A7, roughness: 0.45 });
  for (let b = 0; b < 10; b++) {
    const angle = (b / 10) * Math.PI * 2;
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 14), bowelMat);
    loop.position.set(Math.cos(angle) * 0.08, -0.32 + (b % 3) * 0.04, 0.12 + Math.sin(angle) * 0.04);
    loop.rotation.x = b * 0.4;
    loop.rotation.y = b * 0.3;
    stomachGroup.add(loop);
  }

  // Large Intestine / Colon Frame (Ascending, Transverse, Descending Colon)
  const colonMat = new THREE.MeshStandardMaterial({ color: 0xB88A90, roughness: 0.42 });
  // Ascending Colon (Right)
  const ascColon = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.38, 10), colonMat);
  ascColon.position.set(0.24, -0.32, 0.10);
  stomachGroup.add(ascColon);

  // Transverse Colon
  const transColon = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.46, 10), colonMat);
  transColon.rotation.z = Math.PI * 0.5;
  transColon.position.set(0, -0.12, 0.14);
  stomachGroup.add(transColon);

  // Descending Colon (Left)
  const descColon = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.38, 10), colonMat);
  descColon.position.set(-0.24, -0.32, 0.10);
  stomachGroup.add(descColon);

  // ── ENDOCRINE PANCREAS ──
  const pancreasGroup = new THREE.Group();
  pancreasGroup.name = 'pancreas';
  const pancMat = new THREE.MeshStandardMaterial({
    color: 0xE2B86E,
    roughness: 0.50,
    metalness: 0.06,
    emissive: 0x583E10,
    emissiveIntensity: 0.35,
  });

  const pancHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pancMat);
  pancHead.scale.set(1.0, 1.2, 0.6);
  pancHead.position.set(0.04, -0.06, 0.08);
  pancreasGroup.add(pancHead);

  const pancBodyCurve = new THREE.LineCurve3(
    new THREE.Vector3(0.04, -0.06, 0.08),
    new THREE.Vector3(-0.22, 0.02, 0.04)
  );
  pancreasGroup.add(new THREE.Mesh(new THREE.TubeGeometry(pancBodyCurve, 10, 0.028, 8, false), pancMat));

  // ── KIDNEYS & ADRENAL GLANDS ──
  const kidneyGroup = new THREE.Group();
  kidneyGroup.name = 'kidneys';
  const kidMat = new THREE.MeshStandardMaterial({
    color: 0x942B3B,
    roughness: 0.32,
    metalness: 0.14,
    emissive: 0x48121A,
    emissiveIntensity: 0.45,
  });

  const adrenalMat = new THREE.MeshStandardMaterial({ color: 0xE8B85C, roughness: 0.45 });

  [-1, 1].forEach((side) => {
    // Bean-shaped kidney
    const kidGeo = new THREE.SphereGeometry(0.09, 16, 16);
    kidGeo.scale(0.7, 1.25, 0.65);
    const kidney = new THREE.Mesh(kidGeo, kidMat);
    kidney.position.set(side * 0.20, side === 1 ? -0.16 : -0.12, -0.08); // Right kidney is lower due to liver
    kidney.rotation.z = side * -0.15;
    kidneyGroup.add(kidney);

    // Pyramidal Adrenal Gland atop kidney
    const adrenal = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.045, 6), adrenalMat);
    adrenal.position.set(side * 0.20, (side === 1 ? -0.16 : -0.12) + 0.12, -0.08);
    kidneyGroup.add(adrenal);

    // Ureter descending to bladder
    const ureterCurve = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.19, -0.16, -0.07),
      new THREE.Vector3(side * 0.05, -0.68, 0.04)
    );
    kidneyGroup.add(new THREE.Mesh(new THREE.TubeGeometry(ureterCurve, 8, 0.005, 5, false), cartilageMaterial));
  });

  // Urinary Bladder in anterior pelvis
  const bladder = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), stomMat);
  bladder.scale.set(1.1, 0.9, 1.0);
  bladder.position.set(0, -0.68, 0.06);
  kidneyGroup.add(bladder);

  // ── THYROID GLAND & LARYNGEAL CARTILAGE (Neck) ──
  const thyroidGroup = new THREE.Group();
  thyroidGroup.name = 'thyroid';
  const thyrMat = new THREE.MeshStandardMaterial({
    color: 0xC85064,
    roughness: 0.35,
    metalness: 0.08,
    emissive: 0x581622,
    emissiveIntensity: 0.40,
  });

  // Bilateral lobes connected by central isthmus
  [-1, 1].forEach((side) => {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), thyrMat);
    lobe.scale.set(0.7, 1.4, 0.6);
    lobe.position.set(side * 0.038, 1.06, 0.11);
    thyroidGroup.add(lobe);
  });

  const isthmus = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.016, 0.012), thyrMat);
  isthmus.position.set(0, 1.04, 0.12);
  thyroidGroup.add(isthmus);

  // Thyroid Cartilage (Adam's Apple)
  const thyrCart = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.048, 0.024), cartilageMaterial);
  thyrCart.position.set(0, 1.12, 0.10);
  thyroidGroup.add(thyrCart);

  return { lungsGroup, liverGroup, stomachGroup, pancreasGroup, kidneyGroup, thyroidGroup };
}

/* ─────────────────────────────────────────────────────────────
   5. COMPLETE MUSCULAR SYSTEM (Procedural Fallback & Overlay)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteMuscularSystem(): THREE.Group {
  const muscleGroup = new THREE.Group();
  muscleGroup.name = 'muscular';

  // Bilateral Major Muscles (Pectoralis, Deltoid, Biceps, Quads, Hamstrings, Gastrocnemius, Gluteus)
  [-1, 1].forEach((side) => {
    // Pectoralis Major
    const pecGeo = new THREE.SphereGeometry(0.18, 16, 16);
    pecGeo.scale(1.2, 0.7, 0.4);
    const pec = new THREE.Mesh(pecGeo, muscleMaterial);
    pec.position.set(side * 0.16, 0.62, 0.16);
    pec.rotation.z = side * -0.25;
    pec.rotation.y = side * 0.20;
    muscleGroup.add(pec);

    // Deltoid
    const deltGeo = new THREE.SphereGeometry(0.12, 14, 14);
    deltGeo.scale(0.8, 1.3, 0.9);
    const delt = new THREE.Mesh(deltGeo, muscleMaterial);
    delt.position.set(side * 0.38, 0.72, 0.02);
    delt.rotation.z = side * 0.15;
    muscleGroup.add(delt);

    // Biceps Brachii
    const bicGeo = new THREE.CylinderGeometry(0.045, 0.040, 0.42, 12);
    bicGeo.scale(1.0, 1.0, 0.8);
    const bicep = new THREE.Mesh(bicGeo, muscleMaterial);
    bicep.position.set(side * 0.40, 0.38, 0.04);
    muscleGroup.add(bicep);

    // Triceps Brachii
    const tric = new THREE.Mesh(bicGeo.clone(), muscleMaterial);
    tric.position.set(side * 0.40, 0.38, -0.05);
    muscleGroup.add(tric);

    // Forearm Flexors
    const foreGeo = new THREE.CylinderGeometry(0.040, 0.028, 0.45, 10);
    const fore = new THREE.Mesh(foreGeo, muscleMaterial);
    fore.position.set(side * 0.42, -0.12, 0.02);
    muscleGroup.add(fore);

    // Quadriceps Femoris
    const quadGeo = new THREE.CylinderGeometry(0.09, 0.065, 0.75, 14);
    quadGeo.scale(1.1, 1.0, 1.1);
    const quad = new THREE.Mesh(quadGeo, muscleMaterial);
    quad.position.set(side * 0.16, -1.25, 0.04);
    muscleGroup.add(quad);

    // Hamstrings
    const ham = new THREE.Mesh(quadGeo.clone(), muscleMaterial);
    ham.position.set(side * 0.16, -1.25, -0.04);
    muscleGroup.add(ham);

    // Gastrocnemius (Calf)
    const calfGeo = new THREE.SphereGeometry(0.075, 14, 14);
    calfGeo.scale(0.9, 1.8, 1.1);
    const calf = new THREE.Mesh(calfGeo, muscleMaterial);
    calf.position.set(side * 0.17, -1.95, -0.04);
    muscleGroup.add(calf);

    // Gluteus Maximus & Medius
    const glutGeo = new THREE.SphereGeometry(0.14, 16, 16);
    glutGeo.scale(1.0, 1.2, 0.9);
    const glute = new THREE.Mesh(glutGeo, muscleMaterial);
    glute.position.set(side * 0.16, -0.72, -0.12);
    muscleGroup.add(glute);
  });

  // Rectus Abdominis ("6-pack" segmented abdominal wall columns)
  for (let r = 0; r < 3; r++) {
    [-1, 1].forEach((side) => {
      const segGeo = new THREE.BoxGeometry(0.07, 0.09, 0.035);
      const seg = new THREE.Mesh(segGeo, muscleMaterial);
      seg.position.set(side * 0.05, 0.35 - r * 0.12, 0.18);
      muscleGroup.add(seg);
    });
  }

  // External Obliques
  [-1, 1].forEach((side) => {
    const obGeo = new THREE.CylinderGeometry(0.06, 0.07, 0.38, 8);
    const ob = new THREE.Mesh(obGeo, muscleMaterial);
    ob.position.set(side * 0.20, 0.20, 0.12);
    ob.rotation.z = side * 0.25;
    muscleGroup.add(ob);
  });

  // Trapezius & Latissimus Dorsi
  const trapGeo = new THREE.ConeGeometry(0.24, 0.55, 4);
  const trap = new THREE.Mesh(trapGeo, muscleMaterial);
  trap.position.set(0, 0.72, -0.14);
  trap.rotation.z = Math.PI;
  muscleGroup.add(trap);

  return muscleGroup;
}

/* ─────────────────────────────────────────────────────────────
   6. COMPLETE LYMPHATIC SYSTEM
   ───────────────────────────────────────────────────────────── */
export function buildCompleteLymphaticSystem(): THREE.Group {
  const lymphGroup = new THREE.Group();
  lymphGroup.name = 'lymphatic';

  // Thoracic Duct
  const ductCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.02, -0.35, -0.06),
    new THREE.Vector3(0.02, 0.25, -0.07),
    new THREE.Vector3(0.01, 0.75, -0.05),
    new THREE.Vector3(-0.06, 0.98, -0.02),
  ]);
  lymphGroup.add(new THREE.Mesh(new THREE.TubeGeometry(ductCurve, 24, 0.005, 6, false), lymphMaterial));

  // Cisterna Chyli
  const cChyli = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), lymphMaterial);
  cChyli.position.set(0.02, -0.35, -0.06);
  lymphGroup.add(cChyli);

  // Cervical Lymph Nodes (Neck)
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 5; i++) {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 6), lymphMaterial);
      node.position.set(side * (0.07 + i * 0.012), 1.15 - i * 0.06, 0.08 - i * 0.02);
      lymphGroup.add(node);
    }
  });

  // Axillary Lymph Nodes (Armpits)
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 6; i++) {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.010, 6, 6), lymphMaterial);
      node.position.set(
        side * (0.28 + (i % 2) * 0.03),
        0.58 + (i % 3) * 0.04,
        0.02 + (i % 2) * 0.02
      );
      lymphGroup.add(node);
    }
  });

  // Inguinal Lymph Nodes (Groin)
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 5; i++) {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), lymphMaterial);
      node.position.set(side * (0.08 + i * 0.025), -0.74 + i * 0.02, 0.12 - i * 0.015);
      lymphGroup.add(node);
    }
  });

  // Spleen (Highlighted Lymphoid Organ)
  const spleenMat = new THREE.MeshStandardMaterial({
    color: 0x52B788,
    roughness: 0.35,
    metalness: 0.20,
    emissive: 0x1B4332,
    emissiveIntensity: 0.45,
  });
  const spleen = new THREE.Mesh(new THREE.SphereGeometry(0.078, 14, 14), spleenMat);
  spleen.scale.set(1.1, 0.7, 0.6);
  spleen.position.set(-0.42, 0.06, 0.12);
  lymphGroup.add(spleen);

  return lymphGroup;
}

/* ─────────────────────────────────────────────────────────────
   7. COMPLETE REPRODUCTIVE SYSTEM
   ───────────────────────────────────────────────────────────── */
export function buildCompleteReproductiveSystem(): THREE.Group {
  const reproGroup = new THREE.Group();
  reproGroup.name = 'reproductive';

  // Uterus
  const uterusGeo = new THREE.ConeGeometry(0.065, 0.12, 16);
  const uterus = new THREE.Mesh(uterusGeo, reproductiveMaterial);
  uterus.position.set(0, -0.68, 0.04);
  uterus.rotation.x = Math.PI * 0.15;
  reproGroup.add(uterus);

  // Cervix
  const cervix = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 10), reproductiveMaterial);
  cervix.position.set(0, -0.76, 0.01);
  reproGroup.add(cervix);

  // Fallopian Tubes & Ovaries
  [-1, 1].forEach((side) => {
    const tubeCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(side * 0.03, -0.63, 0.05),
      new THREE.Vector3(side * 0.08, -0.60, 0.06),
      new THREE.Vector3(side * 0.14, -0.62, 0.04),
      new THREE.Vector3(side * 0.16, -0.66, 0.02)
    );
    reproGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 14, 0.007, 6, false), reproductiveMaterial));

    const ovaryMat = new THREE.MeshStandardMaterial({
      color: 0xF2E8D8,
      roughness: 0.35,
      metalness: 0.10,
      emissive: 0xB8344D,
      emissiveIntensity: 0.30,
    });
    const ovary = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), ovaryMat);
    ovary.scale.set(1.2, 0.7, 0.8);
    ovary.position.set(side * 0.15, -0.67, 0.01);
    reproGroup.add(ovary);
  });

  return reproGroup;
}

/* ─────────────────────────────────────────────────────────────
   8. COMPLETE SENSORY ORGANS (Auditory Cochlea & Canals)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteSensorySystem(): THREE.Group {
  const sensoryGroup = new THREE.Group();
  sensoryGroup.name = 'sensory';

  const earMat = new THREE.MeshStandardMaterial({
    color: 0xE09F3E,
    roughness: 0.25,
    metalness: 0.30,
    emissive: 0xB87314,
    emissiveIntensity: 0.60,
  });

  [-1, 1].forEach((side) => {
    // Cochlea (Spiral shell)
    const cochlea = new THREE.Mesh(
      new THREE.TorusGeometry(0.018, 0.006, 8, 16, Math.PI * 2.5),
      earMat
    );
    cochlea.position.set(side * 0.15, 1.48, 0.02);
    cochlea.rotation.y = side * Math.PI * 0.5;
    sensoryGroup.add(cochlea);

    // 3 Semicircular Canals (Anterior, Posterior, Lateral)
    const canal1 = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.003, 6, 12, Math.PI * 1.5), earMat);
    canal1.position.set(side * 0.15, 1.51, 0.02);
    sensoryGroup.add(canal1);

    const canal2 = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.003, 6, 12, Math.PI * 1.5), earMat);
    canal2.position.set(side * 0.15, 1.50, 0.04);
    canal2.rotation.x = Math.PI * 0.5;
    sensoryGroup.add(canal2);

    // Vestibulocochlear Nerve (CN VIII)
    const cnVIII = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 6), nerveMaterial);
    cnVIII.position.set(side * 0.11, 1.48, 0.01);
    cnVIII.rotation.z = side * Math.PI * 0.5;
    sensoryGroup.add(cnVIII);
  });

  return sensoryGroup;
}

/* ─────────────────────────────────────────────────────────────
   9. COMPLETE INTEGUMENTARY SYSTEM (Skin Envelope)
   ───────────────────────────────────────────────────────────── */
export function buildCompleteIntegumentarySystem(): THREE.Group {
  const integGroup = new THREE.Group();
  integGroup.name = 'integumentary';

  // Head Dermis
  const headDermis = new THREE.Mesh(new THREE.SphereGeometry(0.35, 28, 28), integumentaryMaterial);
  headDermis.scale.set(0.86, 1.06, 0.96);
  headDermis.position.set(0, 1.55, 0);
  integGroup.add(headDermis);

  // Torso Dermis
  const torsoDermis = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 1.62, 28), integumentaryMaterial);
  torsoDermis.position.set(0, 0.25, 0.02);
  integGroup.add(torsoDermis);

  // Pelvis Dermis
  const pelvisDermis = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.33, 0.56, 24), integumentaryMaterial);
  pelvisDermis.position.set(0, -0.72, 0);
  integGroup.add(pelvisDermis);

  // Limbs Dermis
  [-1, 1].forEach((side) => {
    const armDermis = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.06, 1.28, 16), integumentaryMaterial);
    armDermis.position.set(side * 0.44, 0.25, 0);
    armDermis.rotation.z = side * 0.05;
    integGroup.add(armDermis);

    const legDermis = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.075, 1.88, 18), integumentaryMaterial);
    legDermis.position.set(side * 0.17, -1.65, 0);
    integGroup.add(legDermis);
  });

  return integGroup;
}

/* ─────────────────────────────────────────────────────────────
   10. HOLOGRAPHIC BIO-SILHOUETTE
   ───────────────────────────────────────────────────────────── */
export function buildHolographicHumanSilhouette(): THREE.Group {
  const silhouetteGroup = new THREE.Group();
  silhouetteGroup.name = 'silhouette';

  const holoMat = new THREE.MeshBasicMaterial({
    color: 0xE9D9C9,
    wireframe: true,
    transparent: true,
    opacity: 0.06,
  });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), holoMat);
  head.scale.set(0.85, 1.05, 0.95);
  head.position.set(0, 1.58, 0.02);
  silhouetteGroup.add(head);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 1.55, 16), holoMat);
  torso.position.set(0, 0.32, 0);
  silhouetteGroup.add(torso);

  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.045, 1.2, 10), holoMat);
    arm.position.set(side * 0.44, 0.30, 0);
    arm.rotation.z = side * 0.05;
    silhouetteGroup.add(arm);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.055, 1.8, 12), holoMat);
    leg.position.set(side * 0.17, -1.55, 0);
    silhouetteGroup.add(leg);
  });

  return silhouetteGroup;
}
