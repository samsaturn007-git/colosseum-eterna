"use client";

import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ─── Tree-of-Life WebGL Scene ───
 * Procedural tree with roots morphing into circuits,
 * energy particles flowing from roots → trunk → branches,
 * bioluminescent glow and scroll-driven activation.
 */

interface TreeSceneProps {
  scrollProgress: number; // 0..1 from parent scroll tracking
}

// --- Shader: energy particles
const particleVertexShader = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  uniform float uTime;
  uniform float uProgress;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    float progress = uProgress;

    vec3 pos = position;
    // Particles rise along Y based on scroll progress
    float rise = mod(pos.y + uTime * aSpeed * 0.3 + aPhase * 6.28, 8.0) - 4.0;
    pos.y = rise;

    // Fade in with scroll, pulse with time
    vAlpha = smoothstep(0.0, 0.3, progress) *
             (0.4 + 0.6 * sin(uTime * 2.0 + aPhase * 6.28));

    // Gentle sway
    pos.x += sin(uTime * 0.5 + aPhase * 6.28) * 0.15;
    pos.z += cos(uTime * 0.4 + aPhase * 4.0) * 0.1;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (200.0 / -mvPosition.z) * (0.3 + 0.7 * progress);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const particleFragmentShader = `
  varying float vAlpha;
  varying float vPhase;
  uniform vec3 uColor1;
  uniform vec3 uColor2;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float glow = exp(-d * 6.0);
    vec3 color = mix(uColor1, uColor2, vPhase);
    gl_FragColor = vec4(color, glow * vAlpha * 0.8);
  }
`;

// --- Shader: glowing branches/circuits
const branchVertexShader = `
  varying vec2 vUv;
  varying float vY;
  void main() {
    vUv = uv;
    vY = position.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const branchFragmentShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform vec3 uColorBase;
  uniform vec3 uColorGlow;
  varying vec2 vUv;
  varying float vY;

  void main() {
    // Normalize Y from roots (-4) to canopy (4)
    float normalizedY = (vY + 4.0) / 8.0;

    // Energy flows upward based on scroll progress
    float energyFront = uProgress;
    float energyAt = smoothstep(energyFront - 0.3, energyFront, normalizedY);
    float energyBehind = smoothstep(0.0, energyFront, normalizedY);

    // Pulse along the energy front
    float pulse = sin(uTime * 3.0 - normalizedY * 10.0) * 0.5 + 0.5;

    vec3 color = mix(uColorBase, uColorGlow, energyBehind * (0.5 + 0.5 * pulse));
    float alpha = 0.15 + energyBehind * 0.65 * (0.7 + 0.3 * pulse);

    // Circuit-like glow at energy front
    float frontGlow = exp(-abs(normalizedY - energyFront) * 15.0) * uProgress;
    color += uColorGlow * frontGlow * 2.0;
    alpha += frontGlow * 0.5;

    gl_FragColor = vec4(color, alpha);
  }
`;

function createTreeGeometry(): THREE.Group {
  const group = new THREE.Group();

  const branchMaterial = new THREE.ShaderMaterial({
    vertexShader: branchVertexShader,
    fragmentShader: branchFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uColorBase: { value: new THREE.Color(0x0d2818) },
      uColorGlow: { value: new THREE.Color(0x00e5c8) },
    },
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Trunk
  const trunkGeom = new THREE.CylinderGeometry(0.08, 0.15, 4, 8);
  const trunk = new THREE.Mesh(trunkGeom, branchMaterial);
  trunk.position.y = 0;
  group.add(trunk);

  // Generate branches procedurally
  const branchCount = 12;
  for (let i = 0; i < branchCount; i++) {
    const t = i / branchCount;
    const y = -1.5 + t * 5; // from roots to canopy
    const angle = t * Math.PI * 4 + (Math.random() - 0.5) * 1.5;
    const length = 0.5 + Math.random() * 1.5;
    const isRoot = y < 0;

    const branchGeom = new THREE.CylinderGeometry(
      0.01,
      isRoot ? 0.04 : 0.03,
      length,
      4
    );
    const branch = new THREE.Mesh(branchGeom, branchMaterial.clone());

    branch.position.set(
      Math.cos(angle) * (isRoot ? 0.2 : 0.15),
      y,
      Math.sin(angle) * (isRoot ? 0.2 : 0.15)
    );

    const tiltAngle = isRoot
      ? Math.PI * 0.6 + Math.random() * 0.4
      : Math.PI * 0.15 + Math.random() * 0.3;
    branch.rotation.z = Math.cos(angle) * tiltAngle;
    branch.rotation.x = Math.sin(angle) * tiltAngle * 0.5;

    group.add(branch);

    // Sub-branches for canopy
    if (!isRoot && Math.random() > 0.4) {
      const subLength = 0.3 + Math.random() * 0.6;
      const subGeom = new THREE.CylinderGeometry(0.005, 0.015, subLength, 3);
      const sub = new THREE.Mesh(subGeom, branchMaterial.clone());
      sub.position.set(
        branch.position.x + Math.cos(angle + 1) * length * 0.3,
        branch.position.y + 0.3,
        branch.position.z + Math.sin(angle + 1) * length * 0.3
      );
      sub.rotation.z = branch.rotation.z + (Math.random() - 0.5) * 0.8;
      group.add(sub);
    }
  }

  // Root network (circuit-like)
  const rootCount = 8;
  for (let i = 0; i < rootCount; i++) {
    const angle = (i / rootCount) * Math.PI * 2;
    const segments = 3 + Math.floor(Math.random() * 3);
    let prevX = Math.cos(angle) * 0.15;
    let prevY = -2;
    let prevZ = Math.sin(angle) * 0.15;

    for (let s = 0; s < segments; s++) {
      const segLength = 0.4 + Math.random() * 0.5;
      const nextX = prevX + Math.cos(angle + s * 0.3) * segLength * 0.7;
      const nextY = prevY - segLength * 0.5;
      const nextZ = prevZ + Math.sin(angle + s * 0.3) * segLength * 0.3;

      // Straight segments = circuit-like appearance
      const rootGeom = new THREE.CylinderGeometry(0.008, 0.02, segLength, 3);
      const root = new THREE.Mesh(rootGeom, branchMaterial.clone());
      root.position.set(
        (prevX + nextX) / 2,
        (prevY + nextY) / 2,
        (prevZ + nextZ) / 2
      );
      root.lookAt(nextX, nextY, nextZ);
      root.rotateX(Math.PI / 2);
      group.add(root);

      // Circuit junction nodes
      if (s > 0) {
        const nodeGeom = new THREE.SphereGeometry(0.025, 6, 6);
        const node = new THREE.Mesh(nodeGeom, branchMaterial.clone());
        node.position.set(prevX, prevY, prevZ);
        group.add(node);
      }

      prevX = nextX;
      prevY = nextY;
      prevZ = nextZ;
    }
  }

  return group;
}

function createParticleSystem(): THREE.Points {
  const count = 400;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const radius = 0.2 + Math.random() * 2.5;
    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = Math.sin(theta) * radius * 0.6;
    sizes[i] = 1.5 + Math.random() * 4;
    phases[i] = Math.random();
    speeds[i] = 0.3 + Math.random() * 0.7;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

  const material = new THREE.ShaderMaterial({
    vertexShader: particleVertexShader,
    fragmentShader: particleFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uColor1: { value: new THREE.Color(0x00e5c8) },
      uColor2: { value: new THREE.Color(0x34d399) },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geometry, material);
}

export default function TreeScene({ scrollProgress }: TreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    tree: THREE.Group;
    particles: THREE.Points;
    mouse: { x: number; y: number };
    animId: number;
  } | null>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!sceneRef.current) return;
    sceneRef.current.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    sceneRef.current.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, []);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1a14, 0.08);

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x0d2818, 0.4);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00e5c8, 1, 15);
    pointLight1.position.set(2, 3, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x34d399, 0.6, 12);
    pointLight2.position.set(-2, -2, 2);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xd4a853, 0.3, 10);
    pointLight3.position.set(0, -3, 1);
    scene.add(pointLight3);

    // Tree and particles
    const tree = createTreeGeometry();
    scene.add(tree);

    const particles = createParticleSystem();
    scene.add(particles);

    const ref = {
      scene,
      camera,
      renderer,
      tree,
      particles,
      mouse: { x: 0, y: 0 },
      animId: 0,
    };
    sceneRef.current = ref;

    // Animation
    const clock = new THREE.Clock();
    function animate() {
      ref.animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Update uniforms on tree meshes
      tree.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.ShaderMaterial) {
          child.material.uniforms.uTime.value = elapsed;
          child.material.uniforms.uProgress.value = scrollProgress;
        }
      });

      // Update particle uniforms
      const pMat = particles.material as THREE.ShaderMaterial;
      pMat.uniforms.uTime.value = elapsed;
      pMat.uniforms.uProgress.value = scrollProgress;

      // Mouse parallax
      const targetRotY = ref.mouse.x * 0.15;
      const targetRotX = ref.mouse.y * 0.08;
      tree.rotation.y += (targetRotY - tree.rotation.y) * 0.03;
      tree.rotation.x += (targetRotX - tree.rotation.x) * 0.03;
      particles.rotation.y = tree.rotation.y * 0.5;

      // Scroll-based camera movement
      camera.position.y = -scrollProgress * 2;
      camera.lookAt(0, camera.position.y + 0.5, 0);

      // Pulsing lights
      pointLight1.intensity = 0.8 + Math.sin(elapsed * 1.5) * 0.3 + scrollProgress * 0.5;
      pointLight2.intensity = 0.5 + Math.sin(elapsed * 1.2 + 1) * 0.2 + scrollProgress * 0.3;

      renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(ref.animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      renderer.dispose();
      container.removeChild(renderer.domElement);
      sceneRef.current = null;
    };
  }, [reducedMotion, handleMouseMove]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update progress without re-mounting
  useEffect(() => {
    // Progress is read directly via closure in animation loop
  }, [scrollProgress]);

  if (reducedMotion) {
    // Static fallback
    return (
      <div className="absolute inset-0 bg-gradient-eterna">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,200,0.15)_0%,_transparent_70%)]" />
      </div>
    );
  }

  return <div ref={containerRef} className="absolute inset-0" />;
}
