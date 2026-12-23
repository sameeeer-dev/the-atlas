
import * as THREE from 'three';

const TEXTURES = {
  earth: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
  normal: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg',
  specular: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg',
  clouds: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png'
};

export function createPlanetaryGlobe(container) {
  if (!container) return;

  // Avoid duplicate canvases if the page is revisited.
  container.querySelectorAll('canvas').forEach(canvas => canvas.remove());

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    1,
    0.1,
    100
  );

  camera.position.z = 5.1;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  container.appendChild(renderer.domElement);

  const earthGroup = new THREE.Group();
  scene.add(earthGroup);

  const geometry = new THREE.SphereGeometry(1.48, 96, 96);

  const textureLoader = new THREE.TextureLoader();
  const loadedTextures = [];

  let earthMaterial;
  let cloudMaterial;
  let cloudMesh;
  let animationFrame;
  let destroyed = false;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x8ba8c5, 0.55);
  scene.add(ambientLight);

  const sunlight = new THREE.DirectionalLight(0xffe8c5, 3.2);
  sunlight.position.set(-4, 2.5, 5);
  scene.add(sunlight);

  const fillLight = new THREE.DirectionalLight(0x568bb5, 1.1);
  fillLight.position.set(4, -1, -3);
  scene.add(fillLight);

  // Fallback surface while textures load.
  const fallbackMaterial = new THREE.MeshStandardMaterial({
    color: 0x285577,
    roughness: 0.9,
    metalness: 0
  });

  const earth = new THREE.Mesh(geometry, fallbackMaterial);
  earthGroup.add(earth);

  // Load the Earth surface textures.
  const loadTexture = (url, onLoad, options = {}) => {
    textureLoader.load(
      url,
      texture => {
        if (destroyed) {
          texture.dispose();
          return;
        }

        loadedTextures.push(texture);

        if (options.color) {
          texture.colorSpace = THREE.SRGBColorSpace;
        }

        texture.anisotropy = Math.min(
          renderer.capabilities.getMaxAnisotropy(),
          8
        );

        onLoad(texture);
      },
      undefined,
      error => {
        console.warn('Atlas Earth texture could not load:', url, error);
      }
    );
  };

  loadTexture(TEXTURES.earth, texture => {
    if (earthMaterial) {
      earthMaterial.map = texture;
      earthMaterial.needsUpdate = true;
      return;
    }

    earthMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      color: 0xffffff,
      shininess: 12,
      specular: new THREE.Color(0x263f55)
    });

    earth.material = earthMaterial;
    fallbackMaterial.dispose();
  }, { color: true });

  loadTexture(TEXTURES.normal, texture => {
    if (!earthMaterial) return;

    earthMaterial.normalMap = texture;
    earthMaterial.normalScale = new THREE.Vector2(0.65, 0.65);
    earthMaterial.needsUpdate = true;
  });

  loadTexture(TEXTURES.specular, texture => {
    if (!earthMaterial) return;

    earthMaterial.specularMap = texture;
    earthMaterial.needsUpdate = true;
  });

  // Cloud layer
  loadTexture(TEXTURES.clouds, texture => {
    const cloudGeometry = new THREE.SphereGeometry(
      1.505,
      96,
      96
    );

    cloudMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.FrontSide
    });

    cloudMesh = new THREE.Mesh(cloudGeometry, cloudMaterial);
    earthGroup.add(cloudMesh);
  }, { color: true });

  // Atmospheric halo
  const atmosphereGeometry = new THREE.SphereGeometry(
    1.59,
    96,
    96
  );

  const atmosphereMaterial = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: {
        value: new THREE.Color(0x8bcbe8)
      }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPositionNormal;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);

        gl_Position = projectionMatrix *
          modelViewMatrix *
          vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 vNormal;
      varying vec3 vPositionNormal;

      void main() {
        float intensity = pow(
          0.68 - dot(vNormal, vPositionNormal),
          3.0
        );

        gl_FragColor = vec4(glowColor, intensity * 0.8);
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false
  });

  const atmosphere = new THREE.Mesh(
    atmosphereGeometry,
    atmosphereMaterial
  );

  earthGroup.add(atmosphere);

  // Subtle star field
  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];

  for (let i = 0; i < 900; i++) {
    const radius = 7 + Math.random() * 16;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    starPositions.push(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );
  }

  starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)
  );

  const starMaterial = new THREE.PointsMaterial({
    color: 0xc9d7df,
    size: 0.018,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // Position Earth to show Asia and the Indian Ocean.
  earthGroup.rotation.y = 2.6;
earthGroup.rotation.x = 0.08;


  // =========================================
  // INDIA — GEOGRAPHIC MARKER
  // =========================================

  const indiaLatitude = 20.5937;
  const indiaLongitude = 78.9629;
  const markerRadius = 1.495;

  const latitude = THREE.MathUtils.degToRad(indiaLatitude);
  const longitude = THREE.MathUtils.degToRad(indiaLongitude);

  const phi = longitude + Math.PI;

  const indiaPosition = new THREE.Vector3(
    -markerRadius * Math.cos(phi) * Math.cos(latitude),
    markerRadius * Math.sin(latitude),
    markerRadius * Math.sin(phi) * Math.cos(latitude)
  );

  const indiaMarker = new THREE.Group();

  indiaMarker.position.copy(indiaPosition);
  indiaMarker.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 0, 1),
    indiaPosition.clone().normalize()
  );

  // Warm illuminated centre
  const indiaDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 20, 20),
    new THREE.MeshBasicMaterial({
      color: 0xf1c879
    })
  );

  indiaMarker.add(indiaDot);

  // Fine circular locator
  const indiaRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.043, 0.003, 8, 48),
    new THREE.MeshBasicMaterial({
      color: 0xf1c879,
      transparent: true,
      opacity: 0.95
    })
  );

  indiaMarker.add(indiaRing);

  // Soft outer halo
  const indiaHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.065, 20, 20),
    new THREE.MeshBasicMaterial({
      color: 0xf1c879,
      transparent: true,
      opacity: 0.12,
      depthWrite: false
    })
  );

  indiaMarker.add(indiaHalo);
  earthGroup.add(indiaMarker);


  // =========================================
  // INTERACTIVE GLOBE CONTROLS
  // =========================================

  let isDragging = false;
  let previousPointerX = 0;
  let previousPointerY = 0;

  let rotationVelocityX = 0;
  let rotationVelocityY = 0;

  const canvas = renderer.domElement;

  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y';

  function onPointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    isDragging = true;

    previousPointerX = event.clientX;
    previousPointerY = event.clientY;

    rotationVelocityX = 0;
    rotationVelocityY = 0;

    canvas.style.cursor = 'grabbing';
    canvas.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (!isDragging) return;

    const deltaX = event.clientX - previousPointerX;
    const deltaY = event.clientY - previousPointerY;

    previousPointerX = event.clientX;
    previousPointerY = event.clientY;

    const sensitivity = 0.004;

    rotationVelocityX = deltaX * sensitivity;
    rotationVelocityY = deltaY * sensitivity;

    earthGroup.rotation.y += rotationVelocityX;
    earthGroup.rotation.x += rotationVelocityY;

    // Limit vertical rotation.
    earthGroup.rotation.x = THREE.MathUtils.clamp(
      earthGroup.rotation.x,
      -0.8,
      0.8
    );
  }

  function onPointerUp(event) {
    if (!isDragging) return;

    isDragging = false;
    canvas.style.cursor = 'grab';

    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  // Responsive rendering
  function resize() {
    if (destroyed) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  // Animation
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  
function animate() {
  if (destroyed) return;

  animationFrame = requestAnimationFrame(animate);

  if (!reducedMotion) {
    if (!isDragging) {
      // Natural rotation and gradual inertia.
      earthGroup.rotation.y += rotationVelocityX + 0.00035;
      earthGroup.rotation.x += rotationVelocityY;

      rotationVelocityX *= 0.96;
      rotationVelocityY *= 0.96;

      // Stop very small residual movements.
      if (Math.abs(rotationVelocityX) < 0.00001) {
        rotationVelocityX = 0;
      }

      if (Math.abs(rotationVelocityY) < 0.00001) {
        rotationVelocityY = 0;
      }

      earthGroup.rotation.x = THREE.MathUtils.clamp(
        earthGroup.rotation.x,
        -0.8,
        0.8
      );
    }

    if (cloudMesh) {
      cloudMesh.rotation.y += 0.00012;
    }
if (indiaMarker) {
  const pulse = 1 + Math.sin(performance.now() * 0.002) * 0.12;
  indiaMarker.scale.setScalar(pulse);
}
    stars.rotation.y += 0.000025;
  }

  renderer.render(scene, camera);
}


  animate();

  return {
    destroy() {
      destroyed = true;

      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      geometry.dispose();
      fallbackMaterial.dispose();

      indiaDot.geometry.dispose();
indiaDot.material.dispose();

indiaRing.geometry.dispose();
indiaRing.material.dispose();

indiaHalo.geometry.dispose();
indiaHalo.material.dispose();

      earthMaterial?.dispose();
      cloudMaterial?.dispose();

      cloudMesh?.geometry.dispose();

      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();

      starGeometry.dispose();
      starMaterial.dispose();

      loadedTextures.forEach(texture => texture.dispose());
canvas.removeEventListener('pointerdown', onPointerDown);
canvas.removeEventListener('pointermove', onPointerMove);
canvas.removeEventListener('pointerup', onPointerUp);
canvas.removeEventListener('pointercancel', onPointerUp);
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
