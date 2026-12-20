import * as THREE from "three";

const mount = document.querySelector("#heroCanvas");
if (!mount) throw new Error("Hero WebGL mount not found.");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
const lowPower = coarsePointer || window.innerWidth < 700;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: !lowPower,
    powerPreference: "low-power",
    stencil: false,
    depth: true
  });
} catch (error) {
  mount.dataset.webgl = "unavailable";
  console.info("WebGL unavailable; CSS visual fallback remains active.", error);
}

if (renderer) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  camera.position.set(0, 0, 10);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.7));
  renderer.setSize(mount.clientWidth, mount.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.domElement.className = "hero-webgl-canvas";
  renderer.domElement.setAttribute("aria-hidden", "true");
  mount.appendChild(renderer.domElement);

  const sculpture = new THREE.Group();
  scene.add(sculpture);

  const ambient = new THREE.AmbientLight(0xb7d4ff, 1.25);
  scene.add(ambient);
  const keyLight = new THREE.PointLight(0x9cebd8, 38, 24);
  keyLight.position.set(3.8, 3.5, 5);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0x819fff, 34, 24);
  rimLight.position.set(-4, -2, -3);
  scene.add(rimLight);

  const ringMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x9beedb, metalness: 0.72, roughness: 0.23, emissive: 0x123d36, emissiveIntensity: 0.35 }),
    new THREE.MeshStandardMaterial({ color: 0x9abfff, metalness: 0.78, roughness: 0.2, emissive: 0x172d5c, emissiveIntensity: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0xc4b7ff, metalness: 0.68, roughness: 0.26, emissive: 0x2a1d56, emissiveIntensity: 0.28 })
  ];

  const ringSpecs = [
    { radius: 2.12, tube: 0.035, rotation: [0.28, 0.18, 0.2] },
    { radius: 1.72, tube: 0.027, rotation: [1.13, 0.3, -0.52] },
    { radius: 1.36, tube: 0.022, rotation: [0.68, 1.08, 0.72] }
  ];
  const rings = ringSpecs.map((spec, index) => {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(spec.radius, spec.tube, 12, 180), ringMaterials[index]);
    mesh.rotation.set(...spec.rotation);
    sculpture.add(mesh);
    return mesh;
  });

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.72, 4),
    new THREE.MeshPhysicalMaterial({
      color: 0xd5fff4,
      metalness: 0.38,
      roughness: 0.16,
      transmission: 0.28,
      thickness: 1.2,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: 0x1b8b78,
      emissiveIntensity: 0.28
    })
  );
  sculpture.add(core);

  const innerCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.31, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xb9fff0 })
  );
  sculpture.add(innerCore);

  const nodeGeometry = new THREE.SphereGeometry(0.075, 18, 18);
  const nodeMaterial = new THREE.MeshStandardMaterial({
    color: 0xc8fff2, emissive: 0x5ce3c2, emissiveIntensity: 1.8,
    metalness: 0.3, roughness: 0.2
  });
  const nodes = [];
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
    node.position.set(Math.cos(angle) * 2.12, Math.sin(angle) * 2.12, Math.sin(angle * 2) * 0.34);
    sculpture.add(node);
    nodes.push(node);
  }

  const particleCount = lowPower ? 230 : 460;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const radius = 2.5 + Math.random() * 1.65;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({ color: 0x9ec9ed, size: lowPower ? 0.018 : 0.023, transparent: true, opacity: 0.62, sizeAttenuation: true })
  );
  sculpture.add(particles);

  const pointer = new THREE.Vector2(0, 0);
  const target = new THREE.Vector2(0, 0);
  const onPointerMove = (event) => {
    const rect = mount.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    target.y = -((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const onPointerLeave = () => target.set(0, 0);
  if (!coarsePointer && !reducedMotion) {
    mount.addEventListener("pointermove", onPointerMove, { passive: true });
    mount.addEventListener("pointerleave", onPointerLeave, { passive: true });
  }

  let visible = true;
  let pageVisible = !document.hidden;
  let frame = 0;
  let previousTime = 0;
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && pageVisible) start();
    else stop();
  }, { threshold: 0.05 });
  observer.observe(mount);

  const resizeObserver = new ResizeObserver(() => {
    const width = Math.max(1, mount.clientWidth);
    const height = Math.max(1, mount.clientHeight);
    camera.aspect = width / height;
    camera.position.z = width < 520 ? 11.4 : 10;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  });
  resizeObserver.observe(mount);

  function render(time) {
    if (!renderer) return;
    const delta = Math.min((time - (previousTime || time)) / 1000, 0.04);
    previousTime = time;
    if (!reducedMotion) {
      pointer.lerp(target, 1 - Math.exp(-delta * 3.2));
      sculpture.rotation.y += delta * 0.105;
      sculpture.rotation.x += delta * 0.035;
      sculpture.rotation.y += pointer.x * delta * 0.24;
      sculpture.rotation.x += pointer.y * delta * 0.16;
      rings[0].rotation.z += delta * 0.035;
      rings[1].rotation.y -= delta * 0.055;
      rings[2].rotation.x += delta * 0.045;
      core.rotation.y -= delta * 0.12;
      core.rotation.x += delta * 0.07;
      particles.rotation.y -= delta * 0.012;
      nodes.forEach((node, index) => {
        node.position.z = Math.sin(time * 0.00055 + index * 1.4) * 0.42;
      });
    }
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }

  function start() {
    if (!frame && visible && pageVisible) {
      previousTime = 0;
      frame = requestAnimationFrame(render);
    }
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  }

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    if (pageVisible && visible) start();
    else stop();
  });
  if (reducedMotion) renderer.render(scene, camera);
  else start();

  window.addEventListener("pagehide", () => {
    stop();
    observer.disconnect();
    resizeObserver.disconnect();
    mount.removeEventListener("pointermove", onPointerMove);
    mount.removeEventListener("pointerleave", onPointerLeave);
    scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    renderer.dispose();
  }, { once: true });
}
