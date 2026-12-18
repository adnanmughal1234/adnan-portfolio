/**
 * Animation and 3D tuning. Lower numbers = faster / lighter.
 */
export const animation = {
  /** Scroll-reveal duration in ms (also see .reveal in index.css). */
  revealDurationMs: 550,
  /** Delay between items revealed together (skills, projects). */
  staggerMs: 60,
  /** Max stagger so long lists don't feel slow. */
  maxStaggerMs: 360,
};

export const galaxy = {
  starCount: 1800,
  color: 0x67e8f9,
  size: 0.009,
  opacity: 0.75,
  rotationSpeed: 0.05, // radians per second
  maxPixelRatio: 1.5,
};

export const earth = {
  modelPath: "/planet/scene.gltf",
  scale: 3,
  autoRotateSpeed: 1.5,
  maxPixelRatio: 1.5,
  camera: { fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] },
};
