import * as THREE from "./vendor/three.module.js";

(() => {
  const hero = document.querySelector("body#top .hero");
  if (!hero) return;

  const globe = document.createElement("div");
  globe.id = "earth-globe";
  globe.setAttribute("aria-hidden", "true");
  hero.appendChild(globe);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 4.5;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(globe.clientWidth || 500, globe.clientHeight || 500);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  globe.appendChild(renderer.domElement);

  const earthGroup = new THREE.Group();
  scene.add(earthGroup);

  const loader = new THREE.TextureLoader();

  const earthTexture = loader.load(
    "images/optimized/earth-day.webp",
    texture => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    }
  );

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1, 96, 96),
    new THREE.MeshPhongMaterial({
      map: earthTexture,
      shininess: 12
    })
  );

  earthGroup.add(earth);

  const cloudTexture = loader.load("images/earth-clouds.png");

  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.008, 96, 96),
    new THREE.MeshPhongMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    })
  );

  earthGroup.add(clouds);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.045, 96, 96),
    new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          float intensity = pow(
            0.72 - dot(normalize(vNormal), normalize(vViewPosition)),
            3.0
          );
          gl_FragColor = vec4(0.18, 0.65, 1.0, intensity * 0.8);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false
    })
  );

  earthGroup.add(atmosphere);

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));

  const sunlight = new THREE.DirectionalLight(0xffffff, 2.4);
  sunlight.position.set(-3, 2, 4);
  scene.add(sunlight);

  earthGroup.rotation.z = -0.12;
  earthGroup.rotation.y = -0.35;

  function resize() {
    const width = globe.clientWidth;
    const height = globe.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(globe);
  resize();

  let animationFrame;

  function animate() {
    animationFrame = requestAnimationFrame(animate);

    earth.rotation.y += 0.0008;
    clouds.rotation.y += 0.0011;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(animationFrame);
    observer.disconnect();
    renderer.dispose();
    earthTexture.dispose();
    cloudTexture.dispose();
  }, { once: true });
})();
